frappe.pages['dashboard'].on_page_load = function(wrapper) {
	var page = frappe.ui.make_app_page({
		parent: wrapper,
		title: 'Interactive Dashboard',
		single_column: true
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_selling_trends",
		callback: function(r) {
			let data = {
				labels: r.message.map(d => d.month),
				datasets: [
					{
						name: "Selling Trends",
						values: r.message.map(d => d.total)
					}
				]
			};

			let chart = new frappe.Chart("#selling-trends", {
				title: "Selling Trends",
				data: data,
				type: 'bar',
				height: 250,
				colors: ['#7cd6fd']
			});
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_on_leave_employees",
		callback: function(r) {
			let on_leave_employees_html = '<h5>On Leave Employees</h5><ul class="list-group">';
			r.message.forEach(employee => {
				on_leave_employees_html += `<li class="list-group-item">${employee.employee_name}</li>`;
			});
			on_leave_employees_html += '</ul>';
			$("#on-leave-employees").html(on_leave_employees_html);
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_new_jobs",
		callback: function(r) {
			let new_jobs_html = '<h5>New Jobs</h5><ul class="list-group">';
			r.message.forEach(job => {
				new_jobs_html += `<li class="list-group-item">${job.job_title} - ${job.company}</li>`;
			});
			new_jobs_html += '</ul>';
			$("#new-jobs").html(new_jobs_html);
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_last_comments",
		callback: function(r) {
			let last_comments_html = '<h5>Last Comments</h5><ul class="list-group">';
			r.message.forEach(comment => {
				last_comments_html += `<li class="list-group-item">"${comment.comment}" - ${comment.comment_by}</li>`;
			});
			last_comments_html += '</ul>';
			$("#last-comments").html(last_comments_html);
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_opportunities",
		callback: function(r) {
			let opportunities_html = '<h5>Opportunities</h5>';
			let total_opportunities = r.message.reduce((acc, d) => acc + d.total, 0);
			r.message.forEach(opportunity => {
				let percentage = (opportunity.total / total_opportunities) * 100;
				opportunities_html += `
					<div class="progress">
						<div class="progress-bar" role="progressbar" aria-valuenow="${percentage}" aria-valuemin="0" aria-valuemax="100" style="width: ${percentage}%;">
							${opportunity.opportunity_type}
						</div>
					</div>
				`;
			});
			$("#opportunities").html(opportunities_html);
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_upcoming_events",
		callback: function(r) {
			let upcoming_events_html = '<h5>Upcoming Events</h5><ul class="list-group">';
			r.message.forEach(event => {
				upcoming_events_html += `<li class="list-group-item">${event.subject} - ${event.starts_on}</li>`;
			});
			upcoming_events_html += '</ul>';
			$("#upcoming-events").html(upcoming_events_html);
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_upcoming_deals",
		callback: function(r) {
			let upcoming_deals_html = '<h5>Upcoming Deals</h5><ul class="list-group">';
			r.message.forEach(deal => {
				upcoming_deals_html += `<li class="list-group-item">${deal.name} - $${deal.opportunity_amount}</li>`;
			});
			upcoming_deals_html += '</ul>';
			$("#upcoming-deals").html(upcoming_deals_html);
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_gross_profit",
		callback: function(r) {
			let gross_profit = r.message[0].total_sales - r.message[0].total_cost;
			let gross_profit_margin = (gross_profit / r.message[0].total_sales) * 100;
			let gross_profit_data = {
				labels: ["Gross Profit Margin"],
				datasets: [
					{
						name: "Gross Profit",
						values: [gross_profit_margin]
					}
				]
			};

			let gross_profit_chart = new frappe.Chart("#gross-profit", {
				title: "Gross Profit",
				data: gross_profit_data,
				type: 'percentage',
				height: 250,
				colors: ['#7cd6fd']
			});
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_new_leads",
		callback: function(r) {
			let new_leads_data = {
				labels: r.message.map(d => d.month),
				datasets: [
					{
						name: "New Leads",
						values: r.message.map(d => d.total)
					}
				]
			};

			let new_leads_chart = new frappe.Chart("#new-leads", {
				title: "New Leads",
				data: new_leads_data,
				type: 'line',
				height: 250,
				colors: ['#7cd6fd']
			});
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_quotation_lost_reasons",
		callback: function(r) {
			let quotation_lost_reasons_data = {
				labels: r.message.map(d => d.lost_reason),
				datasets: [
					{
						name: "Quotation Lost Reasons",
						values: r.message.map(d => d.total)
					}
				]
			};

			let quotation_lost_reasons_chart = new frappe.Chart("#quotation-lost-reasons", {
				title: "Quotation Lost Reasons",
				data: quotation_lost_reasons_data,
				type: 'pie',
				height: 250,
				colors: ['#ff5858', '#743ee2', '#7cd6fd']
			});
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_daily_attendance",
		callback: function(r) {
			let daily_attendance_data = {
				labels: r.message.map(d => d.status),
				datasets: [
					{
						name: "Daily Attendance",
						values: r.message.map(d => d.total)
					}
				]
			};

			let daily_attendance_chart = new frappe.Chart("#daily-attendance", {
				title: "Daily Attendance",
				data: daily_attendance_data,
				type: 'bar',
				height: 250,
				colors: ['#7cd6fd', '#ff5858', '#743ee2']
			});
		}
	});

	frappe.call({
		method: "interactive_dashboard.interactive_dashboard.api.api.get_kpi_board",
		callback: function(r) {
			let kpi_board_data = {
				labels: r.message.map(d => d.indicator),
				datasets: [
					{
						name: "KPI Board",
						values: r.message.map(d => (d.value / d.target) * 100)
					}
				]
			};

			let kpi_board_chart = new frappe.Chart("#kpi-board", {
				title: "KPI Board",
				data: kpi_board_data,
				type: 'percentage',
				height: 250,
				colors: ['#7cd6fd', '#743ee2', '#ff5858']
			});
		}
	});
}
