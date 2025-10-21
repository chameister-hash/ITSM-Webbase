# ChangeVerse User Guide

## Introduction

Welcome to ChangeVerse, the comprehensive Change Management reporting application for IT Service & Operations. This guide will help you navigate and use all features effectively.

## Getting Started

### Login

1. Navigate to the ChangeVerse URL
2. Enter your email and password
3. Click "Login"

**Demo Accounts:**
- **Admin**: `admin@changeverse.local` / `Admin123!`
- **Manager**: `manager@changeverse.local` / `Manager123!`
- **Reporter**: `reporter@changeverse.local` / `Reporter123!`
- **Viewer**: `viewer@changeverse.local` / `Viewer123!`

### Language Selection

Click the language toggle button (TH/EN) in the top-right corner to switch between Thai and English.

## Main Features

### 1. Dashboard

The Dashboard provides an at-a-glance view of your change management metrics:

**KPI Cards:**
- **Success Rate**: Percentage of successfully completed changes (MTD)
- **Failed %**: Percentage of failed changes
- **Backout %**: Percentage of changes that were rolled back
- **Emergency %**: Percentage of emergency changes
- **Changes Causing Incidents**: Number of changes that led to incidents
- **Unplanned Downtime**: Total unplanned downtime in minutes
- **CAB Pending**: Changes awaiting CAB approval
- **Freeze Violations**: Changes overlapping freeze windows without exception

**Change of the Day:**
Highlights the most critical change scheduled for today based on risk, impact, and business criticality.

**Recent Changes:**
Quick view of the latest change requests with direct links to details.

### 2. Change Calendar

Visual representation of all scheduled changes:

- **Week View**: See changes for the current week
- **Month View**: Monthly overview of all changes
- **Color Coding**: Changes are color-coded by risk level
  - 🟢 Green: Low risk
  - 🟡 Yellow: Medium risk
  - 🟠 Orange: High risk
  - 🔴 Red: Very High risk
- **Freeze Periods**: Displayed as shaded areas
- **Conflict Indicators**: Changes in freeze windows are marked

### 3. Change List

Browse and filter all change requests:

**Search:**
- Search by CRQ ID, title, service, owner, or CI name
- Real-time search results

**Filters:**
- Service (PromptPay, ATM, Network, etc.)
- Site (CWT, BBT, SNT, RAMA3)
- Type (Standard, Normal, Emergency)
- Risk Level (Low, Medium, High, Very High)
- Status (Planned, Implementing, Completed, Failed, Rolled back, Cancelled)
- Impact Class (No impact, Degraded, Outage)
- Date Range

**View Modes:**
- **Card View**: Visual cards showing key information
- **Table View**: Detailed table with sortable columns

**Export:**
Click "Export" to download filtered results as Excel

### 4. Change Details

Detailed view of a single change request:

**Overview Tab:**
- CRQ ID and titles (English/Thai)
- Service, site(s), owner, team
- Risk level and change type
- Status and CAB decision
- Impact classification
- Freeze conflict indicators
- Peak hour warnings

**Schedule:**
- Planned start and end times (Asia/Bangkok timezone)
- UTC times shown on hover
- Duration calculation

**Objective:**
Detailed description of what the change aims to achieve

**Rollback Plan:**
Step-by-step procedures to revert if needed

**Linked Incidents:**
List of incidents caused by or related to this change:
- Incident ID and severity
- Duration and summary
- RCA (Root Cause Analysis) link

**Affected CIs:**
Configuration Items impacted by this change with EOS/EOL flags

**Attachments:**
Metadata of related documents (SOPs, screenshots, UAT results)

**Audit Log:**
Complete history of changes to this record with timestamps and user information

**Actions:**
- Export to PDF
- Share link
- Subscribe to updates
- Add notes (with @mentions)

### 5. KPI Analytics

Comprehensive analytics and reporting:

**Current Metrics (MTD):**
- Total changes
- Success rate
- Failed percentage
- Backout percentage
- Emergency percentage
- Unplanned downtime
- Changes causing incidents

**Trend Charts:**
- Daily, weekly, and monthly views
- Success rate over time
- Change volume trends
- Downtime analysis

**Breakdown Analysis:**
View metrics broken down by:
- Service (PromptPay, ATM, Network, etc.)
- Site (CWT, BBT, SNT, RAMA3)
- Team/Owner
- Change Type
- Risk Level
- Platform/CI

**Change Heatmap:**
Visualize change activity by:
- Hour of day
- Day of week
- Identify peak change windows

**Additional Metrics:**
- Lead time to CAB approval
- Mean Time to Implement
- Rollback rate
- Freeze compliance rate

**Export:**
- Excel/CSV: Raw data
- PowerPoint: Auto-generated presentation with charts
- PDF: Formatted report

### 6. Cost Allocation

Site-based cost distribution for DC operations:

**Sites:**
- CWT (Chamchuri Square)
- BBT (Bang Bon Tower)
- SNT (Srinakarin Tower)
- RAMA3

**Features:**
- Service-wise percentage allocation
- Must sum to 100% per site
- Real-time validation
- Gap highlighting
- Historical tracking
- Export capabilities

**Validation:**
- ✓ Green checkmark when total = 100%
- ⚠️ Warning when total ≠ 100%
- Shows gap percentage

### 7. Admin Console

System administration (Admin role only):

**User Management:**
- Create/edit/deactivate users
- Assign roles (Viewer, Reporter, Manager, Admin, Auditor)
- Reset passwords
- Manage 2FA settings

**Service Catalog:**
- Add/edit/remove services
- Configure service tiers
- Set criticality levels

**Freeze Window Management:**
- Create freeze periods
- Define scope (all services or specific ones)
- Set active/inactive status
- Configure exceptions

**Data Sources:**
- Configure BMC Helix connector
- Set up CSV import templates
- Manage Incident API credentials
- CMDB integration settings

**Audit Logs:**
- View all system actions
- Filter by user, action type, date
- Export audit trail for compliance

**System Statistics:**
- Server uptime
- Database size
- API response times
- Error rates
- Active users

## Key Workflows

### Submitting a New Change

1. Navigate to "Changes" page
2. Click "New Change" button
3. Fill required fields:
   - Title (EN/TH)
   - Service and site(s)
   - Change type and risk level
   - Planned window
   - Owner and team
   - Objective
   - Rollback plan
   - Impact classification
4. System automatically:
   - Tags based on keywords
   - Detects freeze conflicts
   - Calculates impact score
   - Flags peak hour changes
5. Submit for CAB review
6. Track status updates

### Importing Changes from CSV

1. Go to "Admin" > "Import"
2. Download CSV template
3. Fill in change data
4. Upload file
5. Review preview and errors
6. Confirm import
7. Changes appear in system

### Generating Weekly Report

1. Go to "KPI Analytics"
2. Select date range (e.g., last week)
3. Choose breakdown dimension (e.g., by service)
4. Click "Export" > "PowerPoint"
5. System generates slides with:
   - KPI summary cards
   - Trend charts
   - Top 10 high-risk changes
   - Failed/backout list
   - Incident summary
   - Cost allocation
   - Appendix with all changes

### Managing Freeze Windows

1. Go to "Admin" > "Freeze Windows"
2. Click "Add Freeze"
3. Enter:
   - Name (e.g., "Year-End Freeze 2025")
   - Start and end dates
   - Scope tags (leave empty for all services)
   - Description
4. Save
5. System auto-detects conflicts for future changes

### Tracking Change-Related Incidents

1. Open change detail page
2. View "Linked Incidents" tab
3. See all incidents with:
   - Incident ID
   - Severity and duration
   - Summary
   - Caused-by-change flag
4. Click incident for full details
5. Add to KPI tracking

## Smart Features

### Auto-Tagging

System automatically tags changes based on keywords in title/description:

**Payment Services:**
- PromptPay, ISO8583, ISO20022, CFR, NSW, ICS, Bulk Payment, APN, ATM, Local Switching, PromptBiz

**Infrastructure:**
- Network, Firewall, F5, WAF, ACI, Storage, Exadata, ESXi, OpenShift, OS Patch, Security

**Operations:**
- DR Test, Failover, Rollback, Upgrade, Patch, Configuration, Migration

### Freeze Conflict Detection

Automatically flags changes that overlap freeze windows:
- Checks time overlap
- Validates scope (service/site match)
- Allows exception tagging
- Reports compliance violations

### Peak-Hour Risk Boosting

Identifies changes during business-critical hours:
- Peak hours: 9 AM-12 PM, 2 PM-5 PM Asia/Bangkok
- Impact score multiplied by 1.5
- Visual warning on change card
- Used for "Change of the Day" calculation

### Impact Scoring

Automated risk calculation:
```
Impact Score = Risk Level × Impact Class × Peak Hour Multiplier
```

**Risk Scores:**
- Low: 1
- Medium: 2
- High: 3
- Very High: 4

**Impact Scores:**
- No impact: 1
- Degraded: 2
- Outage: 3

**Peak Multiplier:**
- Off-peak: 1.0
- Peak hour: 1.5

## Role-Based Permissions

### Viewer
- ✓ View changes and analytics
- ✓ Search and filter
- ✓ View KPIs
- ✗ Create/edit changes
- ✗ Export data
- ✗ Admin functions

### Reporter
- ✓ All Viewer permissions
- ✓ Create new changes
- ✓ Edit own changes
- ✓ Export data
- ✗ Delete changes
- ✗ Admin functions

### Manager
- ✓ All Reporter permissions
- ✓ Edit all changes
- ✓ Delete changes
- ✓ Manage freeze windows
- ✓ View cost allocation
- ✗ System admin

### Admin
- ✓ All Manager permissions
- ✓ User management
- ✓ System configuration
- ✓ Audit logs
- ✓ Data connectors
- ✓ Full control

### Auditor
- ✓ Read-only access to everything
- ✓ Full audit trail
- ✓ Historical data
- ✗ No write permissions

## Tips and Best Practices

1. **Use Auto-Tags**: Include service keywords in titles for automatic tagging
2. **Check Freeze Windows**: Always verify no conflicts before finalizing dates
3. **Document Rollback**: Clear rollback plans reduce MTTR
4. **Link Incidents**: Connect related incidents for better analytics
5. **Export Regularly**: Weekly exports for offline analysis
6. **Review KPIs**: Monthly reviews identify improvement areas
7. **Cost Validation**: Ensure allocations sum to 100% before period close
8. **Subscribe to Changes**: Get email updates for critical changes
9. **Add Notes**: Document decisions and updates with @mentions
10. **Use Filters**: Save frequently used filter combinations

## Troubleshooting

### Cannot Login
- Verify credentials
- Check Caps Lock
- Contact admin for password reset

### Changes Not Showing
- Clear filters
- Check date range
- Verify permissions
- Refresh page

### Export Failed
- Check internet connection
- Try smaller date range
- Contact support if persists

### Freeze Conflict False Positive
- Verify freeze window scope
- Check timezone conversion
- Add exception tag if legitimate

### Missing KPI Data
- ETL job runs nightly
- Wait until next morning for current day data
- Contact admin if consistently missing

## Support

For technical issues or questions:
- **Internal**: Email IT Service & Operations team
- **Documentation**: Check `/api/docs` for API reference
- **Logs**: Available to Admin users in Admin Console

## Appendix

### Services Covered

**Payment Services:**
- PromptPay (ISO8583)
- PromptPay (ISO20022)
- CFR (Check Truncation)
- NSW (National Switch)
- ICS (Inter-bank)
- Bulk Payment
- APN (Any ID Payment)
- ATM Switching
- Local Switching
- PromptBiz

**Infrastructure & Platform:**
- Network (LAN/WAN/VLAN)
- Firewall (Fortinet, Checkpoint)
- F5/WAF (Load Balancer)
- ACI (Cisco ACI)
- Storage (SAN/NAS)
- Exadata (Database Appliance)
- ESXi/VMware
- OpenShift/OPC
- OS Patching
- Security Updates

### Sites

- **CWT**: Chamchuri Square Tower
- **BBT**: Bang Bon Tower
- **SNT**: Srinakarin Tower
- **RAMA3**: Rama 3 Data Center

### Change Types

- **Standard**: Pre-approved, low-risk, repeatable
- **Normal**: Requires CAB approval
- **Emergency**: Urgent, requires expedited approval

### Risk Levels

- **Low**: Minimal impact, well-tested
- **Medium**: Some risk, tested in UAT
- **High**: Significant risk, limited testing
- **Very High**: Critical system, untested

### Impact Classes

- **No Impact**: Transparent to users
- **Degraded**: Reduced performance
- **Outage**: Service unavailable

---

**Version**: 1.0
**Last Updated**: 2025-10-21
**For**: IT Service & Operations
