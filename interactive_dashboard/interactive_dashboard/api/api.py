import frappe

@frappe.whitelist()
def get_selling_trends():
    data = frappe.db.sql("""
        SELECT
            MONTHNAME(posting_date) as month,
            SUM(grand_total) as total
        FROM
            `tabSales Invoice`
        WHERE
            docstatus = 1
        GROUP BY
            MONTH(posting_date)
        ORDER BY
            MONTH(posting_date)
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_kpi_board():
    data = frappe.db.sql("""
        SELECT
            indicator,
            target,
            value
        FROM
            `tabKPI`
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_on_leave_employees():
    data = frappe.db.sql("""
        SELECT
            employee_name
        FROM
            `tabLeave Application`
        WHERE
            CURDATE() BETWEEN from_date AND to_date
            AND status = 'Approved'
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_new_jobs():
    data = frappe.db.sql("""
        SELECT
            job_title,
            company
        FROM
            `tabJob Opening`
        WHERE
            status = 'Open'
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_daily_attendance():
    data = frappe.db.sql("""
        SELECT
            status,
            COUNT(*) as total
        FROM
            `tabAttendance`
        WHERE
            attendance_date = CURDATE()
        GROUP BY
            status
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_quotation_lost_reasons():
    data = frappe.db.sql("""
        SELECT
            lost_reason,
            COUNT(*) as total
        FROM
            `tabQuotation`
        WHERE
            status = 'Lost'
        GROUP BY
            lost_reason
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_last_comments():
    data = frappe.db.sql("""
        SELECT
            comment_by,
            comment
        FROM
            `tabComment`
        ORDER BY
            creation DESC
        LIMIT 5
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_opportunities():
    data = frappe.db.sql("""
        SELECT
            opportunity_type,
            COUNT(*) as total
        FROM
            `tabOpportunity`
        GROUP BY
            opportunity_type
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_upcoming_events():
    data = frappe.db.sql("""
        SELECT
            subject,
            starts_on
        FROM
            `tabEvent`
        WHERE
            starts_on > NOW()
        ORDER BY
            starts_on
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_new_leads():
    data = frappe.db.sql("""
        SELECT
            MONTHNAME(creation) as month,
            COUNT(*) as total
        FROM
            `tabLead`
        GROUP BY
            MONTH(creation)
        ORDER BY
            MONTH(creation)
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_upcoming_deals():
    data = frappe.db.sql("""
        SELECT
            name,
            opportunity_amount
        FROM
            `tabOpportunity`
        WHERE
            status = 'Quotation'
    """, as_dict=1)
    return data

@frappe.whitelist()
def get_gross_profit():
    data = frappe.db.sql("""
        SELECT
            SUM(grand_total) as total_sales,
            SUM(total_cost) as total_cost
        FROM
            `tabSales Invoice`
        WHERE
            docstatus = 1
    """, as_dict=1)
    return data
