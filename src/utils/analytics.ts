import { createClient } from "./supabase/server";

async function fetchAll(supabase: any, table: string, orderCol?: string) {
    let allData: any[] = [];
    let from = 0;
    const step = 1000;
    while (true) {
        let query = supabase.from(table).select('*').range(from, from + step - 1);
        if (orderCol) query = query.order(orderCol);
        const { data, error } = await query;
        if (error) {
            console.error(`Error fetching ${table}:`, error);
            break;
        }
        if (!data || data.length === 0) break;
        allData = allData.concat(data);
        if (data.length < step) break;
        from += step;
    }
    return { data: allData };
}

export async function getAnalyticsData(projectId?: string | null) {
    const supabase = await createClient();

    // Fetch all core tables concurrently, bypassing the 1000-row PostgREST limit
    const [
        { data: allProjects },
        { data: employees },
        { data: attendance },
        { data: materials },
        { data: materialUsage },
        { data: expenses }
    ] = await Promise.all([
        fetchAll(supabase, 'project', 'project_name'),
        fetchAll(supabase, 'employee'),
        fetchAll(supabase, 'attendance'),
        fetchAll(supabase, 'material'),
        fetchAll(supabase, 'material_usage'),
        fetchAll(supabase, 'expenses')
    ]);

    const globalProjects = allProjects || [];

    // Compute project dropdown list
    const projectList = globalProjects.map(p => ({ id: p.project_id, name: p.project_name }));

    // Apply filtering if projectId exists
    const validProjects = projectId
        ? globalProjects.filter(p => p.project_id.toString() === projectId)
        : globalProjects;

    const validEmployees = employees || [];
    const validAttendance = projectId
        ? (attendance || []).filter(a => a.project_id.toString() === projectId)
        : (attendance || []);
    const validMaterials = materials || [];
    const validMaterialUsage = projectId
        ? (materialUsage || []).filter(u => u.project_id.toString() === projectId)
        : (materialUsage || []);
    const validExpenses = projectId
        ? (expenses || []).filter(e => e.project_id.toString() === projectId)
        : (expenses || []);

    // Lookup Maps
    const employeeRateMap = new Map(validEmployees.map(e => [e.employee_id, Number(e.hourly_rate)]));
    const materialCostMap = new Map(validMaterials.map(m => [m.material_id, Number(m.unit_cost)]));
    const materialNameMap = new Map(validMaterials.map(m => [m.material_id, m.material_name]));
    const employeeNameMap = new Map(validEmployees.map(e => [e.employee_id, e.name]));

    // 1. Total Hours Worked
    const totalHoursWorked = validAttendance.reduce((sum, a) => sum + Number(a.hours_worked || 0), 0);

    // 2. Labor Cost
    const totalLaborCost = validAttendance.reduce((sum, a) => {
        const rate = employeeRateMap.get(a.employee_id) || 0;
        return sum + (Number(a.hours_worked) * rate);
    }, 0);

    // 3. Material Cost
    const totalMaterialCost = validMaterialUsage.reduce((sum, u) => {
        const cost = materialCostMap.get(u.material_id) || 0;
        return sum + (Number(u.quantity_used) * cost);
    }, 0);

    // 4. Other Expenses
    const totalOtherExpenses = validExpenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

    // 5. Total Project Cost
    const totalCost = totalLaborCost + totalMaterialCost + totalOtherExpenses;

    // 6 & 7. Cost Overrun & Percentage
    const totalBudget = validProjects.reduce((sum, p) => sum + Number(p.budget || 0), 0);
    const costOverrun = totalCost - totalBudget;
    const costOverrunPercentage = totalBudget > 0 ? (costOverrun / totalBudget) * 100 : 0;

    // --- Per Project Aggregations ---
    const projectStats = validProjects.map(p => {
        const pId = p.project_id;

        // Labor
        const pAtt = validAttendance.filter(a => a.project_id === pId);
        const pHours = pAtt.reduce((sum, a) => sum + Number(a.hours_worked || 0), 0);
        const pLaborCost = pAtt.reduce((sum, a) => sum + (Number(a.hours_worked) * (employeeRateMap.get(a.employee_id) || 0)), 0);

        // Employees Count
        const pEmpIds = new Set(pAtt.map(a => a.employee_id));
        const pEmployeeCount = pEmpIds.size;

        // Material
        const pMat = validMaterialUsage.filter(m => m.project_id === pId);
        const pMatCost = pMat.reduce((sum, m) => sum + (Number(m.quantity_used) * (materialCostMap.get(m.material_id) || 0)), 0);

        // Expenses
        const pExp = validExpenses.filter(e => e.project_id === pId);
        const pOtherCost = pExp.reduce((sum, e) => sum + Number(e.amount || 0), 0);

        const pTotalCost = pLaborCost + pMatCost + pOtherCost;
        const pBudget = Number(p.budget || 0);

        return {
            id: pId,
            name: p.project_name,
            budget: pBudget,
            hours: pHours,
            employeeCount: pEmployeeCount,
            laborCost: pLaborCost,
            materialCost: pMatCost,
            otherExpenses: pOtherCost,
            totalCost: pTotalCost,
            overrun: pTotalCost - pBudget
        };
    });

    // --- Employee Productivity ---
    const employeeStatsMap = new Map();
    validAttendance.forEach(a => {
        const empId = a.employee_id;
        const hours = Number(a.hours_worked || 0);
        if (!employeeStatsMap.has(empId)) {
            employeeStatsMap.set(empId, { id: empId, name: employeeNameMap.get(empId) || 'Unknown', totalHours: 0 });
        }
        employeeStatsMap.get(empId).totalHours += hours;
    });
    const employeeStats = Array.from(employeeStatsMap.values()).sort((a, b) => b.totalHours - a.totalHours);

    // --- Material Usage ---
    const materialUsageStatsMap = new Map();
    validMaterialUsage.forEach(u => {
        const matId = u.material_id;
        const qty = Number(u.quantity_used || 0);
        const cost = qty * (materialCostMap.get(matId) || 0);

        if (!materialUsageStatsMap.has(matId)) {
            materialUsageStatsMap.set(matId, { id: matId, name: materialNameMap.get(matId) || 'Unknown', totalQty: 0, totalCost: 0 });
        }
        const stat = materialUsageStatsMap.get(matId);
        stat.totalQty += qty;
        stat.totalCost += cost;
    });
    const materialStats = Array.from(materialUsageStatsMap.values()).sort((a, b) => b.totalQty - a.totalQty);
    const totalMaterialQuantity = validMaterialUsage.reduce((sum, u) => sum + Number(u.quantity_used || 0), 0);

    // Deduplicate active employees
    const activeEmployeeIds = new Set(validAttendance.map(a => a.employee_id));

    return {
        projectList,
        overall: {
            totalProjects: validProjects.length,
            totalBudget,
            totalHoursWorked,
            totalLaborCost,
            totalMaterialCost,
            totalOtherExpenses,
            totalCost,
            costOverrun,
            costOverrunPercentage,
            totalEmployees: activeEmployeeIds.size,
            totalMaterialQuantity
        },
        projectStats: projectStats.sort((a, b) => b.totalCost - a.totalCost),
        employeeStats,
        materialStats,
        expenseTypes: validExpenses.reduce((acc, curr) => {
            acc[curr.expense_type] = (acc[curr.expense_type] || 0) + Number(curr.amount);
            return acc;
        }, {} as Record<string, number>)
    };
}
