export interface LandingVideoContent {
  blurb: string;
  bullets: string[];
}

// What each demo shows, in plain words. Written from the video notes and
// on-screen captions; AI output in the demos is sample data.
export const videoContent: Record<string, LandingVideoContent> = {
  C01: {
    blurb:
      'See AI scores on every contact in the list, with the hottest leads standing out. Scores shown are sample data.',
    bullets: ['Know who to call next', 'AI scores every contact', 'Hot leads stand out'],
  },
  C02: {
    blurb:
      'Each contact card in the list carries five action chips: Email, Call, SDR, Book and View. Chips are highlighted for illustration. Shown on sample contacts.',
    bullets: [
      'Five action chips on each card',
      'Email, Call, SDR, Book and View',
      'Actions sit right on the card',
    ],
  },
  C03: {
    blurb:
      'Switch the contact list to a table, tick several rows, and a Bulk Actions menu opens. The menu is only shown; no action is applied. Sample data.',
    bullets: [
      'Your contacts in one table view',
      'Tick rows to select several',
      'Bulk Actions menu lists options, none applied',
    ],
  },
  C04: {
    blurb:
      'See contacts as a Kanban board by stage, then drag a card from one stage to another and watch the counts update. Sample data.',
    bullets: [
      'Every contact, in the stage it is in',
      'Four stages, whole pipeline at a glance',
      'Move contacts between stages by dragging',
    ],
  },
  C05: {
    blurb:
      'A dashboard view turns the contact list into summary cards and charts. The video lights up each section, then shows an average AI score. Sample data.',
    bullets: [
      'Summary cards: contacts, score, hot leads',
      'Charts and a top-contacts list',
      'Average AI score across 13 sample contacts',
    ],
  },
  C06: {
    blurb:
      'Open a contact, click AI Auto-Enrich, and the profile updates in place with an enhanced banner. Sample data: demo-mode output, not live AI.',
    bullets: [
      'One click: AI Auto-Enrich',
      'Researching... button state shown',
      'Profile enhanced, right in place',
    ],
  },
  C07: {
    blurb:
      'The contact detail view puts the profile on the left and a tabbed workspace on the right. Sample contact with masked company and email.',
    bullets: [
      'Profile on the left, workspace on the right',
      'Tabs: Overview, Journey, Analytics and more',
      'Includes Communication and Sales Intelligence tabs',
    ],
  },
  C08: {
    blurb:
      "A contact's Journey tab lays out touchpoints as a timeline, newest first. The events shown are invented sample data.",
    bullets: [
      'Touchpoints laid out on one timeline',
      'Newest events on top',
      'Sample data: invented example events',
    ],
  },
  C09: {
    blurb:
      'The Sales Intelligence tab offers an optimizer, discovery questions and deal health for each contact. Sample data: demo-mode output, not live AI.',
    bullets: [
      'Press a button, see sales intelligence',
      'Optimizer, discovery questions, deal health',
      'Next steps shown for the deal',
    ],
  },
  C10: {
    blurb:
      'Click Email on a contact and a Compose Email modal opens with the subject and message prefilled. The typing shown is illustrative sample data.',
    bullets: [
      'Email any contact in one click',
      'Compose Email modal opens from the contact view',
      'Subject and message prefilled',
    ],
  },
  C11: {
    blurb:
      'The AI Agents tab in a contact lets you scroll a persona list and choose a persona and mode. Sample data; no agent is run and selections are sped up.',
    bullets: [
      'Scroll through the persona list',
      'Pick a persona, then open the mode menu',
      'Nothing is run: sample data',
    ],
  },
  C12: {
    blurb:
      'The SDR Agents tab groups core agent cards and a grid of intelligence agents in one place. Nothing is run in the video.',
    bullets: [
      '18 AI agents, one tab',
      'Six core agent cards',
      '12 intelligence agents, in one grid',
    ],
  },
  C13: {
    blurb:
      'Open the Cold Email SDR panel inside the SDR Agents tab, then open its settings modal. The agent is not run; settings shown are defaults.',
    bullets: [
      'Set up your cold email agent',
      "Open the agent's settings",
      'Cold Email SDR, in the SDR Agents tab',
    ],
  },
  C14: {
    blurb:
      'One SDR Campaigns modal opens from a contact card, with four tabs and a list of personas to choose from. Nothing is run in the video.',
    bullets: [
      'SDR Campaigns, from the SDR chip on a card',
      'Choose an SDR persona',
      'Four tabs in one modal',
    ],
  },
  C15: {
    blurb:
      'Browse the SDR persona picker, grouped into five categories, with a tone shown on each persona card. Selection shown is illustrative sample data.',
    bullets: [
      'Five groups of personas',
      'Each persona has its own tone',
      'Sales, lifecycle, events, partners and product',
    ],
  },
  C16: {
    blurb:
      'In the Campaign Builder, build an outreach sequence step by step and drag steps to reorder them. The example sequence is sample data and nothing is saved.',
    bullets: [
      'Build the whole sequence',
      'Drag to reorder',
      'Step by step, in the Campaign Builder',
    ],
  },
  C17: {
    blurb:
      'Open Quick Actions on a contact, tap Call, pick a script and start a call. The call is a simulation using sample data.',
    bullets: [
      'Tap Call in Quick Actions',
      'Pick a script, start the call',
      'Sample data: simulated call',
    ],
  },
  C18: {
    blurb:
      'Import contacts from a CSV: view the format guide, upload a file, then preview the parsed rows before importing. The example file is invented sample data.',
    bullets: ['Upload a CSV file', 'Ready to Import: contacts parsed', 'Preview & Import table'],
  },
  C19: {
    blurb:
      'A calendar view lays your contacts out on a month grid as placeholder events. These events are illustrative, not logged activity.',
    bullets: [
      'Your contacts, on a calendar',
      'Placeholder events on a month grid',
      'Sample data: placeholder events',
    ],
  },
  C20: {
    blurb:
      'A timeline view groups contact events by day, newest first, and scrolls back through them. Events are built from sample contact fields; scrolling is animated.',
    bullets: [
      'Contact events listed newest first',
      'Events grouped under day headings',
      'Scroll back to when contacts were added',
    ],
  },
  C21: {
    blurb:
      'Type in the search box and the contact grid narrows; pick an interest level and the grid follows. Transitions are animated for illustration on sample data.',
    bullets: [
      'Type in the search box, grid narrows',
      'Pick an interest level, grid follows',
      'Result count updates with each change',
    ],
  },
  C22: {
    blurb:
      "Use the toolbar's status and interest dropdowns, separately or stacked, to narrow the contact board. Counts shown are from sample contacts.",
    bullets: [
      'Filter contacts by status',
      'Status and interest filters, stacked',
      'Contact counts shown for each filter',
    ],
  },
  C23: {
    blurb:
      "Open the table's Columns panel and tick or untick columns; the table updates to match. Shown on sample data.",
    bullets: [
      'Choose the columns you see',
      'Toggle a column, the table follows',
      'Last Contact column appears when ticked',
    ],
  },
  C24a: {
    blurb:
      'Open the Follow-Up SDR card in the SDR Agents tab and its settings to set the timing. The agent is not run and nothing is saved.',
    bullets: [
      'Set up your follow-up agent',
      'Follow-Up SDR, in the SDR Agents tab',
      'Set the timing in Settings',
    ],
  },
  C24b: {
    blurb:
      'Type an objection in your own words into the Objection-Handling SDR card. Example text is invented sample data; the agent is not run.',
    bullets: [
      'Tell your agent what they said',
      'Type the objection in your own words',
      'Same box, any objection',
    ],
  },
  C25: {
    blurb:
      'The Communication tab shows a tile for each channel, a timeline of messages and calls, and a channel filter. All content is hard-coded sample data.',
    bullets: [
      'A tile per channel with counts',
      'Timeline of sample emails, calls and SMS',
      'Filter the timeline by channel',
    ],
  },
  C30: {
    blurb:
      "Open the Send SMS composer from a contact's Quick Actions and type a message; the character count and cost estimate update as you type. Sample contact, nothing sent.",
    bullets: [
      'Tap SMS in Quick Actions',
      'Type a message in the composer',
      'Count and cost update as you type',
    ],
  },
  C31: {
    blurb:
      'In Compose Email, pick a template to fill the subject and body, then switch on Schedule for Later to set a date and time. Date and time values are illustrative sample entries.',
    bullets: [
      'Pick a template',
      'Schedule for Later date and time fields',
      'Schedule Email button',
    ],
  },
  C32: {
    blurb:
      "The contact's Email Agents modal has four tabs; browse templates and use one to fill the create form. Content is demo sample data.",
    bullets: [
      'Four tabs: Active, Create, Templates, Analytics',
      'Browse email agent templates',
      'Use Template fills the form',
    ],
  },
  C34: {
    blurb:
      'Every contact card in the list shows an AI Agent badge beside the AI score. Sample data: the badge is a fixed demo placeholder, not live agent status.',
    bullets: [
      'An AI Agent badge on the card',
      'Pill with a pulsing dot beside the AI score',
      'Same badge on every card',
    ],
  },
  C35: {
    blurb:
      'Re-sort contact cards from the toolbar, then open the Settings modal and browse its tabs. Sample contacts, nothing saved.',
    bullets: [
      'Re-sort the cards by name, score or company',
      'Settings opens from the toolbar',
      'General, AI, Notifications, Privacy tabs',
    ],
  },
  C37: {
    blurb:
      'Enter a website, start the analysis, and an example Product Intelligence report opens tab by tab. Invented example output from mocked AI, not live.',
    bullets: [
      'Enter a site, start, and the report opens',
      'Company, product, market, contacts tab by tab',
      'Invented example output, mocked AI',
    ],
  },
  C39: {
    blurb:
      'Browse the built-in recurring-revenue playbooks in a modal, filter by category and pick one for a contact. Nothing is run; sample contact.',
    bullets: [
      'Filter by category, then pick a playbook',
      'Strategy, phases, cadence and targets',
      'Use This Playbook button',
    ],
  },
  C40: {
    blurb:
      'On the AI Email Agent panel, start, pause and resume the autopilot and open its activity log. Backend replies and log rows are invented sample data.',
    bullets: [
      'Start, pause and resume the autopilot',
      'View Logs opens the activity log',
      'Each log entry has a message and timestamp',
    ],
  },
  C41: {
    blurb:
      'Open the SDR Campaigns modal to browse personas grouped by use case, then sequence types and quick-action agents. Sample data; nothing is run or sent.',
    bullets: [
      'Browse the persona list, grouped by use case',
      'Sequence types, then quick-action agents',
      'Inside the SDR Campaigns modal',
    ],
  },
  C43: {
    blurb:
      "The contact's Email Tools tab has compose, analyzer, social, schedule and analytics sections. Forms are shown empty and analytics use sample fixture data; nothing is generated or sent.",
    bullets: [
      'Compose, Analyzer and Social forms, left empty',
      'Schedule tab shown as an empty form',
      'Analytics charts use sample fixture data',
    ],
  },
  C44: {
    blurb:
      'Open the Settings modal and click through its tabs, ending on a User Management list of accounts. Nothing is saved; the users shown are invented sample data.',
    bullets: [
      'Theme, language, timezone',
      'Notification toggles by event',
      'User Management lists accounts',
    ],
  },
  G01: {
    blurb:
      'A scripted multi-agent demo replays sample scenarios, with agents handing off one step at a time. Output is canned sample data, not live AI.',
    bullets: [
      'Watch ten agents take turns',
      'Agents hand off, one step at a time',
      'Four sample scenarios',
    ],
  },
  G02: {
    blurb:
      'Narrow a catalog of 50 goals with search, category, priority and complexity filters, and watch the count drop. Static demo data.',
    bullets: [
      'Filter by category, priority, complexity',
      'Sales, then High, then Simple: 50 to 2',
      'Typing email leaves 9 of 50 goals',
    ],
  },
  G03: {
    blurb:
      'Press Start on a goal and watch a scripted run work through six steps with progress filling. Simulated demo with sample results, not live AI.',
    bullets: [
      'Watch one goal run, step by step',
      'Progress fills as steps check off',
      'Sample data: simulated demo',
    ],
  },
  G04: {
    blurb:
      'Press Execute All and six agent cards switch to executing, then complete as the counters change. Scripted demo with sample numbers, not live AI.',
    bullets: [
      'Six agents, one click',
      'Execute All Agents button',
      'Task progress fills, cards complete',
    ],
  },
  G05: {
    blurb:
      "Type a command into the Enhanced AI Console and the demo agent replies in the chat. The replies are the app's built-in canned demo text, shown in demo mode, not live AI. Voice and history are not shown.",
    bullets: [
      'Type a command and press Enter',
      'An Enhanced Demo Agent replies in the chat',
      'Canned demo reply, not live AI',
    ],
  },
  G06: {
    blurb:
      'A demo CRM panel with four tabs: browse sample contacts and deals, see the calendar meetings and an empty activities tab. Hard-coded demo records.',
    bullets: [
      'Four tabs, one workspace',
      'Contacts and Deals tabs with sample records',
      'Activities tab shows its empty state',
    ],
  },
  G10: {
    blurb:
      "Browse ten CRM modules and open each module's detail panel, and pick an agent. All text is hard-coded sample copy, a simulated demo.",
    bullets: ['Ten CRM modules', 'The detail panel for each module', 'Pick an agent'],
  },
  G18: {
    blurb:
      'Browse an integrations catalog by category or search, with each card showing its status. The catalog is hard-coded sample content; nothing is connected.',
    bullets: [
      'Browse tools by category or search',
      'Communication, then CRM filters',
      'Each card shows its status',
    ],
  },
  G19: {
    blurb:
      'Open the API setup guide and flip through its Setup, Help & FAQ and Security tabs. No keys are entered or validated.',
    bullets: [
      'Setup, FAQ and security tabs',
      'API Setup tab instructions',
      'Security tab: how keys and data are handled',
    ],
  },
  G20: {
    blurb:
      'A walkthrough of the in-app how-to guide: a modal with sections you click through, from Getting Started to Goal System, AI Agents and Tips. Guide text is static.',
    bullets: [
      'Browse guide sections in a modal',
      'Getting Started: demo vs live mode, five steps',
      'Jump to Goal System and Tips & Best Practices',
    ],
  },
  L01: {
    blurb:
      'Tasks, deals, contacts and events appear together on one month calendar, with a Filters panel to show or hide each type. All records are sample data.',
    bullets: [
      'Tasks, deals, contacts and events in one grid',
      'Filters panel with four Show checkboxes',
      'Untick Deals and the deal cards vanish',
    ],
  },
  L02: {
    blurb:
      'Drag a deal card or a task to another day on the month calendar to reschedule it. Records are sample data on a mocked backend.',
    bullets: [
      'Drag a deal card from one day to another',
      'Tasks drag too, such as a kickoff checklist',
      'Hover tooltips show deal stage and date',
    ],
  },
  L03: {
    blurb:
      'Right-click a deal or contact on the calendar to open an action menu at the cursor, such as rescheduling a week later or adding to favorites. Sample data.',
    bullets: [
      'Right-click opens an action menu at the cursor',
      'Reschedule +1 week: Dec 11 to Dec 18',
      'Contact menu offers Add to favorites',
    ],
  },
  L04: {
    blurb:
      'The calendar Filters menu lets you stack rules and combine them with AND or OR to narrow which cards appear. Sample data.',
    bullets: [
      'Add a second rule: a new row appears',
      'Record type is deal: AND keeps what matches both',
      'Switch to OR to widen the results',
    ],
  },
  L05: {
    blurb:
      'Create a calendar event that repeats: pick daily, weekly, monthly or yearly, choose weekdays and set how many times it ends. Sample data; nothing is saved.',
    bullets: [
      'Click an empty day, then New event',
      'Repeat cycles daily, weekly, monthly, yearly',
      'Weekly chips for Mon, Wed, Fri',
    ],
  },
  L06: {
    blurb:
      "The calendar's Import / Export menu shows how many events are in view, ready to export as an .ics file. Counts update for week and month. Sample data; no file is generated.",
    bullets: [
      'Import / Export menu lists events in view',
      'Month shows 4 events, week shows 1',
      'Next month: no events in this range',
    ],
  },
  L07: {
    blurb:
      'A task board with four status columns where you can lift a card across columns and filter by priority. In the video the drag is cancelled and nothing is saved. Sample data.',
    bullets: [
      'Task board with four status columns',
      'Lift a card over the In Progress column',
      'Filter by priority with Urgent ticked',
    ],
  },
  L08: {
    blurb:
      'A table view for contacts and deals: tick rows to reveal bulk actions, sort by AI score, switch record type and select all. No bulk action is run. Sample data.',
    bullets: [
      'Tick a few rows to show bulk actions',
      'Bulk bar offers Add tag, Set status, Delete',
      'Sort, switch to Deals, select all on the page',
    ],
  },
  L09: {
    blurb:
      "A contact's journey timeline with type chips that filter rows to emails, meetings or notes, plus collapsible month headers. Sample data.",
    bullets: [
      'Type chips narrow the journey timeline',
      'Emails chip, then add Meetings',
      'Notes chip and collapsible month header',
    ],
  },
  L10: {
    blurb:
      'A Ctrl/Cmd+K command menu: one search box to find records by name or match commands such as Go to Kanban board. Nothing is run in the video. Sample data.',
    bullets: [
      'Press Ctrl+K to open the search box',
      'Type to search records by name',
      'Commands match too, such as the Kanban board',
    ],
  },
  L11: {
    blurb:
      'Contact cards show a score badge and a suggested next action after a short loading spinner. Scores and actions are canned sample output, not live AI.',
    bullets: [
      'Spinner, then score and next action appear',
      'Badge colors: green 82, blue 64, red 38',
      'Sample data: canned AI output',
    ],
  },
  L12: {
    blurb:
      'In the New Contact form, type a name and email, click AI Auto-Fill, and fields such as company, title and city fill in with a confidence figure. Values are canned sample output.',
    bullets: [
      'Auto-Fill unlocks after name and email',
      'Click AI Auto-Fill, see AI Processing',
      'Sample data: canned AI output',
    ],
  },
  L13: {
    blurb:
      'Add a recipient in the email composer, click AI Generate, then apply a suggested subject and message to the form. The email text is canned sample output; nothing is sent.',
    bullets: [
      'Add a recipient, click AI Generate',
      'Apply AI Suggestions fills subject and message',
      'Sample data: canned AI output',
    ],
  },
  L14: {
    blurb:
      "Right-click a calendar card, choose Reorder this day, and drag a row up in the list; the day's cards then show in the new order. Drag animation is illustrative. Sample data.",
    bullets: [
      'Right-click a card, then Reorder this day',
      'Drag a row up in the list',
      'Deal row is first afterwards',
    ],
  },
  L15: {
    blurb:
      'Click an empty day on the calendar and a menu offers what to create there: a task, an event or a contact follow-up. Dates prefill. Nothing is saved. Sample data.',
    bullets: [
      'Click an empty day for a menu',
      'New event form opens with the date filled',
      'New task form shows the due date',
    ],
  },
  L16: {
    blurb:
      'Hover a calendar card to see a small preview beside it: stage, date and value for a deal, time and place for an event, and more. Sample data.',
    bullets: [
      'Hover a deal for stage, date and value',
      'Events show time and location',
      'Contacts and tasks preview too; moving away closes it',
    ],
  },
  L17: {
    blurb:
      'The calendar Filters menu lets you switch record types off and on, filter by status, show favorites only and clear everything. Sample data.',
    bullets: [
      'Tasks off, then deals off',
      'Filter by status and favorites only',
      'Clear filters in one click',
    ],
  },
  L18: {
    blurb:
      'A Views menu applies saved calendar views, each setting layout, filters and record types, such as Sales pipeline or Task week. The four views are invented sample data.',
    bullets: [
      'Open Views to see saved calendar views',
      'Sales pipeline, Starred records, Task week, Events agenda',
      'Name a view, with a Save button beside it',
    ],
  },
  L19: {
    blurb:
      'Click a calendar event to open its details dialog, with a Compact or Full layout toggle and a close button. Event and note are sample data.',
    bullets: [
      'Click an event to open details',
      'Layout toggle: Compact or Full',
      'Close with the X',
    ],
  },
  L20: {
    blurb:
      "Open the calendar's Import / Export menu, choose an .ics file and preview its events before importing; a cancelled event is flagged as skipped. Files are invented; nothing is imported.",
    bullets: [
      'Import / Export from the calendar toolbar',
      "Dialog lists the file's events first",
      'Warning notes a cancelled event skipped',
    ],
  },
  L21: {
    blurb:
      'A task list view where each row has a colored due chip: overdue, today or tomorrow. You can click a chip to edit the date and filter by status. Sample data.',
    bullets: [
      'Each row has a due chip',
      'Click a chip to open the date field',
      'Filter by status: In Progress, Completed',
    ],
  },
  L22: {
    blurb:
      'A contact record opens with nine tabs across the top. The video visits Overview, Journey, Calendar and Tasks; the other five tabs are only hovered. Sample data.',
    bullets: [
      'One contact, nine tabs across the top',
      'Journey tab shows notes and files',
      'Overview, Calendar and Tasks tabs opened',
    ],
  },
  L23: {
    blurb:
      'Write a note on a record with simple formatting such as bold, lists and links, then pin notes so they sit at the top, newest after. Sample data.',
    bullets: [
      'Write a note, click Add note',
      'Rendered bold, list and link',
      'Pinned notes first, then newest',
    ],
  },
  L24: {
    blurb:
      "A contact's Files panel with a drop zone, download and delete icons on each file row, and timeline chips that filter to file entries. Sample data; nothing is uploaded.",
    bullets: [
      'Drag over the zone: it highlights',
      'Each file row has download and delete',
      'Files chip filters the journey timeline',
    ],
  },
  L25: {
    blurb:
      'A deal details dialog with a Compact or Full toggle: compact shows the header and contact, full adds tasks, calendar, notes and files. Sample data.',
    bullets: [
      'Compact and Full toggle in the deal header',
      'Full view scrolls to tasks and notes',
      'Footer actions: Close, Edit Deal, Archive',
    ],
  },
  L26: {
    blurb:
      "The home screen's Favorites block shows starred tasks, deals and contacts. One click on each opens its details or profile. Sample data.",
    bullets: [
      'Favorites block on the home screen',
      'Click a task or a deal to open it',
      'Click a contact to open its profile',
    ],
  },
  L27: {
    blurb:
      'Import contacts from a CSV: read the format guide, choose a file on the Upload tab and see a parsed preview. Sample data; nothing is imported.',
    bullets: [
      'Format guide for the CSV',
      'Upload File tab to pick a file',
      'The file is parsed into a preview',
    ],
  },
  L28: {
    blurb:
      'The home screen with task stats, a Tasks Schedule and a Stage Funnel, plus team assignments and a day panel. Sample data.',
    bullets: [
      'Task stat tiles across the top',
      'Tasks Schedule beside Stage Funnel',
      'Team assignments on the home screen',
    ],
  },
  L29: {
    blurb:
      'A header button opens a dialog listing what mock data would be deleted, with counts, before you confirm. Delete is only hovered in the video. Sample data.',
    bullets: [
      'Header button opens the delete dialog',
      'Counts show what would be deleted first',
      'Delete mock data also found via Ctrl K',
    ],
  },
  L31: {
    blurb:
      "Switch the app between light and dark themes from the header moon icon, or by searching 'dark' in the Ctrl+K menu. The video shows the home screen and calendar in both. Sample data.",
    bullets: [
      'Click the moon to switch theme',
      'Ctrl K, type dark, Toggle dark mode',
      'Same calendar, light and dark',
    ],
  },
  L33: {
    blurb:
      "Open a contact's AI Insights tab, click Generate and three insight cards appear, each ending with suggested actions. Insights are canned sample output, not live AI.",
    bullets: [
      'Open the AI Insights tab on a contact',
      'Generate shows a spinner, then insight cards',
      'Sample data: canned AI output',
    ],
  },
  L34: {
    blurb:
      'Describe a task in the AI Task Assistant and it offers suggestions with subtasks and reasoning. Apply is only hovered, not clicked. Suggestions are canned sample output, not live AI.',
    bullets: [
      'AI Help opens the AI Task Assistant',
      'Prompt typed, thinking dots, then a suggestion',
      'Sample data: canned AI output',
    ],
  },
  L35: {
    blurb:
      'The Upcoming Deals panel shows a success percentage beside each deal after a short spinner, with alert cards on the right. Percentages are canned sample output.',
    bullets: [
      'Sample success % beside each upcoming deal',
      'Alert and insight cards in the right panel',
      'Sample data: canned AI output',
    ],
  },
  L36: {
    blurb:
      'In the Schedule Meeting form, AI Optimize returns suggested times and an agenda, and clicking a time chip fills the date and time. Output is canned sample data.',
    bullets: [
      'Schedule Meeting form, tick an attendee',
      'AI Optimize suggests times and an agenda',
      'Sample data: canned AI output',
    ],
  },
  L38: {
    blurb:
      'One Calendar Settings dialog covers preferences such as week start and meeting length, event visibility and a blocklist. Edits are not saved. Sample data.',
    bullets: [
      'Preferences: week start, workday, meeting length',
      'Event visibility: Everything or Metadata',
      'Blocklist address typed; Block is not pressed',
    ],
  },
  P01: {
    blurb:
      'A pipeline board with five stages. A deal is dragged from Qualification to Negotiation and the column counts and totals update. Sample data.',
    bullets: [
      'Five stages, one board',
      'Real drag of a deal between columns',
      'Column counts and totals change after the drop',
    ],
  },
  P02: {
    blurb:
      'Pipeline deal cards show a win-odds badge, an AI Enhanced chip and an AI Insights panel. The chip, confidence and insight text are demo-mode samples, not live AI.',
    bullets: [
      'Win odds and AI chip on each card',
      'AI insights panel on open deals',
      'Sample data: demo output, not live AI',
    ],
  },
  P03: {
    blurb:
      'Switch one pipeline between six layouts: Kanban, list, table, calendar, dashboard and timeline, in light and dark themes. Sample data.',
    bullets: [
      'Six view buttons in one switcher',
      'Kanban, list, table, calendar, dashboard, timeline',
      'Light and dark themes sweep across',
    ],
  },
  P04: {
    blurb:
      'Press Ctrl+K (or Cmd+K) on the pipeline board to open a command palette. Typing narrows the action rows, and arrow keys highlight one. Nothing is run. Sample data.',
    bullets: [
      'Press Ctrl+K on the pipeline board',
      'Typing narrows the list of actions',
      'Arrow key highlights a row',
    ],
  },
  P05: {
    blurb:
      'Run AI Score All on the pipeline and deals are scored one by one, with a progress banner and an Analysis complete message. Scores are canned demo values, not live AI.',
    bullets: [
      'Progress banner counts deals as they score',
      'AI SCORE column fills in',
      'Sample data: demo-mode scores, not live AI',
    ],
  },
  P06: {
    blurb:
      'Open the Ask AI panel with Ctrl/Cmd+J, type a question about your deals and send it. The video stops at the Thinking state; no answer is shown. Sample data.',
    bullets: [
      'Ask AI panel opens with one shortcut',
      'Question typed into Ask about your deals',
      'Thinking state shown; no answer displayed',
    ],
  },
  P07: {
    blurb:
      'A deal detail page gathers stat cards, the contact, quick actions and a row of tabs in one view. Sample data.',
    bullets: [
      'Stats: value, probability, days in stage',
      'Contact Person card and quick actions',
      'Tab bar from Overview to Assistant',
    ],
  },
  P08: {
    blurb:
      "On a deal's AI Insights tab, one click on Generate insights shows insights, risks, recommendations and next steps. The text is invented sample output, not live AI.",
    bullets: [
      'Open a deal, then the AI Insights tab',
      'Generate insights button, then Analyzing this deal',
      'Sample data: invented output, not live AI',
    ],
  },
  P09: {
    blurb:
      'Ask a question about one deal in the Assistant tab and get a reply with a proposed edit and a next step. Apply is never clicked. The reply is invented sample output.',
    bullets: [
      'Open a deal, then the Assistant tab',
      'Reply shows a proposed edit and next step',
      'Sample data: invented reply, not live AI',
    ],
  },
  P10: {
    blurb:
      "On a deal's Email tab, click Generate Email and a draft streams into the composer, with Preview and tone and length tools shown. The draft is invented sample output.",
    bullets: [
      'Open a deal, then the Email tab',
      'AI is writing, then the draft appears',
      'Sample data: invented draft, not live AI',
    ],
  },
  P12: {
    blurb:
      'A look at the Agents hub: ten SDR agent cards laid out in a grid, then rotating in a 3D ring. Cards are the real hub; agents are not run.',
    bullets: [
      '10 SDR agents, one hub',
      'Cards from the real Agents hub',
      'Agent cards in a grid and a 3D ring',
    ],
  },
  P13: {
    blurb:
      'Pick a lead and a goal, press Run agent, and watch a draft come back with a strategy, an email and CRM updates. The AI output shown is invented sample output.',
    bullets: [
      'Pick a lead and goal, then Run agent',
      'A draft: strategy, email, CRM updates',
      'Sample data: invented output, mocked AI',
    ],
  },
  P14: {
    blurb:
      'Type a deal ID, press Compute Deal Risk and a risk score appears with a reason and a suggested next step. The result shown is invented sample output.',
    bullets: [
      'Enter a deal ID, then compute',
      'Analyzing Deal... loading state',
      'Sample data: invented example output, not live AI',
    ],
  },
  P15: {
    blurb:
      'Build a sales workflow on a visual canvas: add steps from a palette, connect true and false branches, and set up a step in a side panel. Invented example workflow; nothing is saved or run.',
    bullets: [
      'Open Workflows and press New Workflow',
      'Pick steps from the list',
      'Click a step to set it up',
    ],
  },
  P16: {
    blurb:
      'The Analytics page shows pipeline performance on one page: KPI tiles, a stage breakdown table and bar charts of value and deals by stage. Demo values; KPI numbers are blurred.',
    bullets: [
      'KPI tiles across the top',
      'Stage breakdown table',
      'Value and deals by stage, as bar charts',
    ],
  },
  P17: {
    blurb:
      'On Analytics, switch the date range to 7, 30 or 90 days and view the stage funnel, win rate and average time in stage, with hover tooltips. Demo deals; time in stage is an estimate.',
    bullets: [
      'Stage funnel and win rate',
      'Last 7, 30 and 90 days views',
      'Time in stage with hover tooltips',
    ],
  },
  P18: {
    blurb:
      'The revenue forecast chart plots open pipeline against a probability-weighted line by close month, with hover tooltips and a range change. Demo deals, sample data.',
    bullets: [
      'Forecast by close month',
      'Hover tooltips on month points',
      'Weighted line stays below the pipeline bars',
    ],
  },
  P19: {
    blurb:
      'A summary bar sits above the pipeline board and expands to a stage strip with a legend. Filter the board by stage and the bar follows. Demo values, sample data.',
    bullets: [
      'Collapsed bar expands to a stage strip',
      'The bar matches the columns',
      'Filter the board, the bar follows',
    ],
  },
  P20: {
    blurb:
      "Open a pipeline column's menu to rename, recolour, set limits and reorder stages, then review them in the Manage Pipeline Stages dialog. Sample demo deals; nothing is saved.",
    bullets: [
      'Column menu: Rename, WIP limit, Colour',
      'Move left or right, Hide, Delete options',
      'Manage Pipeline Stages dialog',
    ],
  },
  P21: {
    blurb:
      'Filter the pipeline board with quick filter chips, then combine AND/OR groups in an advanced builder. The deal count updates as filters apply. Sample demo deals; nothing is saved.',
    bullets: [
      'Chips: Priority is High, Value > 80000',
      'Advanced builder with two groups',
      'Counts update, like 2 of 6 deals',
    ],
  },
  P22: {
    blurb:
      'Regroup the demo board by stage, priority, owner or company, and stack sort rules such as value then probability to reorder cards. Sample deals; nothing saved.',
    bullets: [
      'Group by Stage, Priority, Owner, Company',
      'Add sort rules and flip direction',
      'Sample data: demo deals, nothing saved',
    ],
  },
  P23: {
    blurb:
      'Load saved board views in one click, keep pinned deals on top, and narrow the board to favorites. Saved views and pins shown are seeded samples.',
    bullets: [
      'Select View loads saved setups',
      'Pinned deal chips on top',
      'Favorites only, Favorite folders',
    ],
  },
  P24: {
    blurb:
      'Tick a few deal cards and a floating bar appears with bulk actions such as stage, priority, owner, tags and export. No action is applied in the video. Sample demo deals.',
    bullets: [
      'Floating bar shows how many are selected',
      'Tags popover and owner actions',
      'Export menu: CSV, XLSX, JSON',
    ],
  },
  P25: {
    blurb:
      'Add a deal without leaving the board, with an inline quick-create row or a New deal dialog opened from the Ctrl+K command palette. Sample demo deals; no deal is created.',
    bullets: [
      'Add Deal opens an inline row',
      'Ctrl+K palette: type new deal',
      'New deal dialog with Title, Company, Value',
    ],
  },
  P26: {
    blurb:
      'Import deals from a spreadsheet in steps: upload a file, match columns automatically, and preview ready, duplicate and error rows. An invented sample file is used; nothing is imported.',
    bullets: [
      'Upload step lists CSV, XLSX and more',
      'Map columns step auto-matches headers',
      'Preview: ready, duplicate and error rows',
    ],
  },
  P28: {
    blurb:
      'Write a note on a deal, type @ to pick a teammate from a list, and an @mention chip drops into the text. Teammates shown are demo names and nothing is saved.',
    bullets: [
      'Type @ and pick from the list',
      'Typing narrows the teammate list',
      'Blue @mention chip inserted',
    ],
  },
  P30: {
    blurb:
      "A deal's Communication tab lists emails, calls and meetings in one place, with channel filters and an expandable email thread. Entries shown are sample items.",
    bullets: [
      'One list per deal',
      'Filter by email, calls, meetings, messages',
      'Sample email thread expands',
    ],
  },
  P33: {
    blurb:
      "The deal page shows a health score and an SLA clock, both worked out from the deal's own fields. Values come from the app's demo rules on sample deals, not AI.",
    bullets: [
      'A health score, an SLA clock',
      "Worked out from the deal's fields",
      'Sample data: demo rules, not AI',
    ],
  },
  P34: {
    blurb:
      'Each deal shows a win probability estimate broken down factor by factor, listing inputs, impact and confidence. Values come from demo rules on sample deals, not AI.',
    bullets: [
      'Win probability, factor by factor',
      'Each factor lists impact and confidence',
      'Sample data: demo rules, not AI',
    ],
  },
  P35: {
    blurb:
      'The Playbooks tab takes an ID and, on Generate Playbooks, fills a result pane with scripts and objection handling. The result shown is canned sample output.',
    bullets: [
      'Fill in an ID, press Generate',
      'Generating Playbooks... loading state',
      'Sample data: canned AI output',
    ],
  },
  P36: {
    blurb:
      'The Autopilot tab takes a contact ID and, on Run, shows a result with next action, channel and a draft. The result shown is canned sample output.',
    bullets: [
      'Enter a contact ID, press Run',
      'Running Autopilot... loading state',
      'Sample data: canned AI output',
    ],
  },
  P37: {
    blurb:
      'The Voice agent tab takes a script and, on Generate, shows a result box with the script and an audio player. The result shown is canned sample output.',
    bullets: [
      'Type a script, press Generate',
      'Generating Voice... loading state',
      'Sample data: canned AI output',
    ],
  },
  P38: {
    blurb:
      'The Video agent tab takes a deal offer and returns a script and a short scene storyboard, shown for two goals. Results are canned sample output, and no video is rendered.',
    bullets: [
      'Pick a goal, press Generate Video',
      'Result: a script and a storyboard',
      'Sample data: canned AI output',
    ],
  },
  P39: {
    blurb:
      "Open a workflow's run history to see each run's status, trigger, duration and steps, then drill into a run's detail. Runs shown are invented sample rows.",
    bullets: [
      'Workflows > Executions run history',
      'Status filter and duration columns',
      'Run detail with workflow diagram',
    ],
  },
  P40: {
    blurb:
      "Create a custom dashboard and add chart and number widgets built from your deals, then reorder them. Widgets use the app's sample demo deals.",
    bullets: [
      'Create dashboard, then Add widget',
      'Bar, number and donut widgets',
      'Move widgets earlier with arrows',
    ],
  },
  P41: {
    blurb:
      'The Views page shows deals in a sortable table with Select all and a saved-views picker. Deals and saved views shown are sample data.',
    bullets: [
      'Sort deals by clicking headers',
      'Select all with a selection banner',
      'Select View picker lists saved views',
    ],
  },
  P42: {
    blurb:
      'Create an API key in Settings, name it, choose a scope and see the key shown once, plus curl examples and a revoke confirmation. Demo keys authenticate nothing.',
    bullets: [
      'Create key, shown once',
      'Settings > API keys: bearer keys',
      'Curl examples and revoke dialog',
    ],
  },
  P44: {
    blurb:
      'Run SDR agents from the hub, then open Analytics to see per-agent results and rankings update, including a failed run. Agent runs shown are mocked.',
    bullets: [
      'Run agents from the SDR Agents hub',
      'Analytics built from each run',
      'Sample data: mocked agent runs, not live',
    ],
  },
  P45: {
    blurb:
      'Use the command palette to find duplicate deals and open a merge dialog, or open the deleted deals panel. Duplicates and deleted deals shown are seeded samples.',
    bullets: [
      'Palette: Find duplicate deals',
      'Merge deals modal: pick values',
      'Palette: Show deleted deals',
    ],
  },
  P46: {
    blurb:
      'The Settings dialog opens from the gear icon with API Keys, General and Permissions tabs, including a role-capabilities table. Shown in demo mode.',
    bullets: [
      'Settings dialog: API Keys tab',
      'General: Data Synchronization, Danger Zone',
      'Permissions: role capabilities table',
    ],
  },
  P47: {
    blurb:
      'The Tasks page shows tasks as a Board, a List or a Calendar, with a status filter and sortable columns. Tasks shown are invented samples.',
    bullets: [
      'Board: To do, In progress, Done',
      'List view sorted by Status',
      'Calendar with due dates, overdue in red',
    ],
  },
  P48: {
    blurb:
      "On the Contacts page, filter the list by typing, open a contact's detail panel, and start the step-by-step import wizard. Insights shown are canned samples.",
    bullets: [
      'Filter box narrows contacts',
      'Detail panel with Research button',
      'Import wizard: Method to Complete',
    ],
  },
  P49: {
    blurb:
      'Open a contact to see its record page with details, linked deals and notes, then jump to another contact from the list. Contacts shown are invented.',
    bullets: [
      'Contact page: details, related deals',
      'Notes on a contact record',
      'Back to list, open a second record',
    ],
  },
  P50: {
    blurb:
      'The Companies list shows sortable columns for every company and a duplicate-merge view. Companies and duplicates shown are invented samples; nothing is merged.',
    bullets: ['Every company, one list', 'Columns and sorting', 'Duplicate companies merge view'],
  },
  P51: {
    blurb:
      'A company record page brings totals, details, deals, contacts and custom fields together on one page. Companies shown are invented samples.',
    bullets: [
      'One page for the whole company',
      'Totals, details, deals, contacts',
      'Custom fields on the record',
    ],
  },
  P52: {
    blurb:
      'In Settings, shape your own data model with custom field types, inline editing and formula fields. Fields shown are invented samples.',
    bullets: ['Field types in Settings > Data model', 'Inline edit of a field', 'Formula fields'],
  },
  P53: {
    blurb:
      'The Settings hub includes roles and permissions: a matrix of what each role can do, plus members. Changes are made in an unsaved draft and discarded.',
    bullets: [
      'Decide who can do what',
      'Roles, permissions, members',
      'Permission matrix toggles, then Discard',
    ],
  },
  P54: {
    blurb:
      'Settings keeps reusable email templates and snippets, with a live preview of each. Templates shown are invented samples and nothing is saved.',
    bullets: [
      'Reuse your best emails',
      'Templates and snippets list',
      'Live preview of a template',
    ],
  },
  P55: {
    blurb:
      'Browse outbound webhooks and inbound workflow triggers, preview a test payload, and see Rotate ask for confirmation. Webhooks shown are invented and nothing is sent or saved.',
    bullets: [
      'Outbound and inbound webhooks',
      'Test icon shows a payload preview',
      'Rotate asks first; shown, not run',
    ],
  },
  P56: {
    blurb:
      'The Email page lists every email thread with a thread viewer and search, and a deal email panel linking threads to records. Threads shown are invented samples.',
    bullets: [
      'Every email thread, in your CRM',
      'Search threads by keyword',
      'Deal email panel with linked records',
    ],
  },
  P58: {
    blurb:
      'The workflow builder has an Auto layout button, an Insert variable picker and a version history panel with a restore confirmation. Workflow and versions shown are invented samples; nothing is saved.',
    bullets: [
      'Auto layout tidies the canvas',
      'Insert variable picker in a task',
      'Version history with restore confirmation',
    ],
  },
  P59: {
    blurb:
      'Mentioning someone with @ in a deal note puts the mention in the notification bell. All content shown is demo-mode sample data.',
    bullets: ['Type @ in a deal note', 'Mentions land in your bell', 'Sample data, nothing sent'],
  },
  P60: {
    blurb:
      'Attach files right on a deal: upload, list and preview attachments in a modal. Files shown are invented samples held only in the browser.',
    bullets: ['Upload files to a deal', 'Attachment list', 'Preview attachments in a modal'],
  },
  P61: {
    blurb:
      'Each deal has its own record page with a header, profile and tabs: Overview, Notes, Tasks, Files and Timeline, with Alt+number tab shortcuts. Deal shown is invented.',
    bullets: [
      'Header, profile and tabs in one view',
      'Overview, Notes, Tasks, Files, Timeline',
      'Alt + 1-9 switches tabs',
    ],
  },
  P62: {
    blurb:
      "Customize a deal's tabs: show, hide and reorder them from a Customize tabs list, then jump between tabs with Alt+number keys. Deal shown is invented.",
    bullets: [
      'Show, hide and reorder deal tabs',
      'Customize tabs list',
      'Alt+5 and Alt+1 switch tabs',
    ],
  },
  P63: {
    blurb:
      'The deal page shows a health score and win probability for each deal, each with its contributing factors, plus a side panel opened from the pipeline board. Sample data; scores come from sample deal fields.',
    bullets: [
      'Health score with its own factors',
      'Positive and negative factors listed',
      'Deal Profile panel opens from a board card',
    ],
  },
  P64: {
    blurb:
      "The gear on a deal card opens a Customize AI Buttons checklist of nine actions. Ticking one swaps that card's quick action - for example Deal Risk replaces Insights - while the next card keeps its own. The choice applies to that card only and is not saved. Sample data.",
    bullets: [
      'Gear opens a checklist of nine AI actions',
      'Deal Risk replaces Insights on that card',
      'Per card only; the choice is not saved',
    ],
  },
  P65: {
    blurb:
      'The SDR Agents hub lists agent cards with category and tags, lets you search them, and supports a batch mode that counts selected agents. Sample data; no agent was run.',
    bullets: [
      'Agent cards show category and tags',
      'Typing "sdr" narrows the grid',
      'Batch Mode panel counts selected agents',
    ],
  },
  P66: {
    blurb:
      'The Agents page has a Controls tab and a Playground tab, each a simple form for setting up an agent. Sample data; nothing was saved or run.',
    bullets: [
      'Autopilot checkbox, agent, persona, 45-day sequence',
      'Playground form: agent ID, step number, prompt',
      'Sample data, demo mode, nothing run',
    ],
  },
  S01: {
    blurb:
      'The landing page shows nine features in one grid and three pricing plans on one page. Sample data and marketing copy from the built-in demo.',
    bullets: ['Nine features, one grid', 'Three plans, one page', 'Sample data, built-in demo'],
  },
  S03: {
    blurb:
      'The contacts page shows stats and contact cards at a glance, with search and filters that narrow the list. Sample data from the built-in demo.',
    bullets: [
      'Stats and cards, at a glance',
      'Search narrows the contact list',
      'Sample data, built-in demo',
    ],
  },
  S04: {
    blurb:
      'The deals page shows pipeline totals and a column for each stage, with deal cards listing value, probability and next step. Sample data from the built-in demo.',
    bullets: [
      'Pipeline totals at the top',
      'Value, probability, next step per deal',
      'Stage-by-stage columns, sample data',
    ],
  },
  S05: {
    blurb:
      'The communication hub shows activity counters at the top and a list of recent items, each with contact, subject and status. Sample data from the built-in demo.',
    bullets: [
      'Four activity counters at the top',
      'Each row: contact, subject, status',
      'Sample data, built-in demo',
    ],
  },
  S06: {
    blurb:
      'The goals page shows a progress bar across the top and goal totals for each individual goal. Sample data from the built-in demo.',
    bullets: [
      'A progress bar across the top',
      'Goal totals for each goal',
      'Sample data, built-in demo',
    ],
  },
  S07: {
    blurb:
      'The AI tools page lists six AI tool cards on one page, each with its own button. Sample data from the built-in demo.',
    bullets: [
      'Three tool cards, each with a button',
      'Three more cards below the first',
      'Sample data, built-in demo',
    ],
  },
  S08: {
    blurb:
      'The video email page shows summary counters at the top and a library of video cards with views and time ago. Sample data from the built-in demo.',
    bullets: [
      'Four counters at the top of the page',
      'Three library cards',
      'Views and time ago on each card',
    ],
  },
  S09: {
    blurb:
      'The reports page shows quarterly sales bars for 2024 and a deals-by-stage list with a count for each stage. Sample data from the built-in demo.',
    bullets: [
      'Quarterly sales bars, Q1 to Q4 2024',
      'Deals listed by stage',
      'A deal count beside each stage',
    ],
  },
  S10: {
    blurb:
      'The appointments page lists upcoming appointments with time and duration, plus a status chip and Join button on every row. Sample data from the built-in demo.',
    bullets: [
      'Three upcoming appointments',
      'Time and duration on each',
      'Status chip and Join button on every row',
    ],
  },
  S11: {
    blurb:
      'The phone page logs recent calls as outgoing, incoming or missed, with a time of day and a Call Back link on each row. Sample data from the built-in demo.',
    bullets: [
      'Recent calls: outgoing, incoming, missed',
      'Time of day on every row',
      'Call Back link on every row',
    ],
  },
  S12: {
    blurb:
      'The invoicing page shows totals for invoiced, paid, pending and overdue amounts, with a status chip on each invoice. Sample data from the built-in demo.',
    bullets: [
      'Totals: invoiced, paid, pending, overdue',
      'Paid, pending or overdue chip per invoice',
      'Sample data, built-in demo',
    ],
  },
  S13: {
    blurb:
      'The document library shows a card for each file with its name, size and a View link, plus a download count. Sample data from the built-in demo.',
    bullets: ['A card per file: name and size', 'A View link on each card', 'Download count shown'],
  },
  S14: {
    blurb:
      'The forms page shows each form with a completion bar, responses, completion rate and created date. Sample data from the built-in demo.',
    bullets: [
      'A completion bar for each form',
      'Responses, completion and created date',
      'Sample data, built-in demo',
    ],
  },
  S20: {
    blurb:
      'The pricing page lays out five plans with feature lists and prices, one marked Popular, and links to contact sales or return to the dashboard. Sample data from the built-in demo.',
    bullets: [
      'Feature list and price on every plan card',
      'Bundle, $99/mo, marked Popular',
      'Contact sales or back to dashboard',
    ],
  },
  S21: {
    blurb:
      'The voice profiles page opens an Add Profile form where you name a voice and set pitch, speed and volume sliders, then Create Profile adds a card. Sample data; the profile is not saved.',
    bullets: [
      'Add Profile opens a form',
      'Name, voice and three sliders',
      'Create Profile adds a card, not saved',
    ],
  },
  S22: {
    blurb:
      'The duplicates page shows two records with the same email side by side, along with a merged preview of both. Sample data from a mocked demo backend.',
    bullets: [
      'Same email, two records',
      'A merged preview of both records',
      'Sample data, mocked demo backend',
    ],
  },
  S23: {
    blurb:
      'The company grouping page gathers contacts at the same company into one card, with four company groups and ten related contacts. Sample data from a mocked demo backend.',
    bullets: ['Four company groups', 'Ten related contacts', 'Contacts at one company in one card'],
  },
  S24: {
    blurb:
      'The tasks page shows each task as a card grouped by status, with overdue and due-today counts worked out from the task list. Sample, invented tasks.',
    bullets: ['Each task is a card', 'Cards grouped by status', 'Overdue and due-today counts'],
  },
  S25: {
    blurb:
      'The SMS page lists message providers with cost per message and delivery rate, and recent messages with status and provider badges. Sample data from a mocked demo backend.',
    bullets: [
      'Providers with cost per message',
      'Delivery rate for each provider',
      'Recent messages with status badges',
    ],
  },
  S26: {
    blurb:
      'The lead automation page lists leads with status and score, and shows campaigns as step-by-step lists of day, channel and task. Sample data from a mocked demo backend.',
    bullets: [
      'Leads with status and score',
      'Campaigns as a list of steps',
      'Each step: a day, a channel, a task',
    ],
  },
  S27: {
    blurb:
      'The circle prospecting page lists prospects and groups them into circles, with a search box that narrows the list. Sample data from a mocked demo backend.',
    bullets: [
      'Prospects with status, connections, engagement',
      'Search narrows the list: 8 to 2',
      'Circles: members, connections, engagement',
    ],
  },
  S28: {
    blurb:
      'The dashboard shows total revenue, conversion rate and last-30-day changes, with an Analytics tab for growth figures. Sample data from invented deals; no AI shown.',
    bullets: [
      'Won deals totalled as revenue',
      'Last 30 days with percentage changes',
      'Analytics tab shows growth and conversion',
    ],
  },
  S29: {
    blurb:
      'The pipeline overview shows total pipeline value and average deal size, plus a Deals by Stage chart with hover details. Sample data from invented deals.',
    bullets: [
      'Total pipeline value across five deals',
      'Average deal size',
      'Deals by stage with hover counts',
    ],
  },
  S30: {
    blurb:
      'The contact analytics page shows lead scores and engagement levels by last contact, in a cropped view of two sections. Sample data from a mocked backend.',
    bullets: [
      'Lead scores shown',
      'Engagement levels by last contact',
      'Sample data, page cropped',
    ],
  },
  S31: {
    blurb:
      'The prompt library dashboard tracks prompt performance, with totals, daily trends, recent prompt runs and A/B tests. Sample data; invented prompt metrics from a mocked backend.',
    bullets: [
      'Prompt totals and score',
      'Daily trends and recent prompt runs',
      'A/B tests, sample data',
    ],
  },
  S32: {
    blurb:
      'The assistants page shows four built-in assistants as cards, each opening a detail panel. Sample data; the stats shown are app defaults, not measured.',
    bullets: [
      'Cards for Contact, Deal, Task, Pipeline',
      'Click a card to open its panel',
      'Sample data, stats are app defaults',
    ],
  },
  S34: {
    blurb:
      'The deal risk page rates sample open deals as low, medium or high risk by days inactive and win probability, with counts at a glance. Sample data from a mocked backend.',
    bullets: [
      'Risk counts at a glance',
      'Low, medium, high rating for every deal',
      'High risk shows days inactive',
    ],
  },
  S35: {
    blurb:
      'The conversion page shows conversion rate, high-potential open deals at 70 percent or more, stuck deals and won revenue. Sample data from invented deals.',
    bullets: [
      'Conversion rate shown',
      'High potential: open deals at 70%+',
      'Stuck: open deals not updated lately',
    ],
  },
  S36: {
    blurb:
      'The pipeline health page counts healthy, at risk and critical deals by win probability, rates each deal, and shows average deal probability per contact. Sample data from invented open deals.',
    bullets: [
      'Counts and value by health group',
      'Each deal rated Healthy, At Risk or Critical',
      'Average deal probability per contact',
    ],
  },
  S37: {
    blurb:
      'The sales cycle page shows average cycle time, sales velocity and a timeline of open deals with days active. Sample data from invented deals.',
    bullets: [
      'Average cycle time and active deal age',
      'Sales velocity with its formula',
      'Open deals: days active and stage',
    ],
  },
  S38: {
    blurb:
      'The win rate page shows overall win rate, deals won and lost, average won deal size and a win rate analysis. Sample data from invented deals.',
    bullets: [
      'Win rate: won deals against lost',
      'Average size of won deals',
      'Win Rate Analysis with revenue impact',
    ],
  },
  S42: {
    blurb:
      'The forecast page groups open deals by quarter, showing weighted value on each card and a projected revenue total. Sample data from invented deals.',
    bullets: [
      'Open deals grouped by quarter',
      'Each card: weighted value',
      'Projected revenue total shown',
    ],
  },
  S43: {
    blurb:
      'The AI apps hub shows app tiles with name, category tag and one-line description, with a category dropdown to switch between sets. Sample still capture; demo metrics hidden.',
    bullets: [
      'App tiles: name, category tag',
      'Eight tiles carry the Analytics tag',
      'Switch to Pipeline: ten tiles',
    ],
  },
  S46: {
    blurb:
      'The content tools page is a hosted demo with four tools, including an image prompt, a calendar date and a video creator tab. Sample data; nothing was generated.',
    bullets: [
      'Four demo tools in one panel',
      'Image Generator tab: a prompt typed',
      'Smart Calendar tab: date set',
    ],
  },
  S47: {
    blurb:
      'The assistant page has a chat box for typing CRM commands, plus tabs for tools and example commands. Sample data; the assistant is not connected and nothing is sent.',
    bullets: [
      'A box for typing a command',
      'Tools tab: categories you can expand',
      'Help tab: example commands',
    ],
  },
  S48: {
    blurb:
      'The branding page lets you type a company name, colours and support details and see a live preview, including tablet and mobile views. Sample values; nothing is saved.',
    bullets: [
      'Type a company name in the preview',
      'Set a primary and a secondary colour',
      'Tablet and mobile preview widths',
    ],
  },
  S50: {
    blurb:
      'The white-label builder lets you pick a quick-start template, tick features and watch the price change, with a package preview and role configuration. Sample data from a mocked backend.',
    bullets: [
      'Pick a quick-start template',
      'Tick Priority Support: price updates',
      'Role Configuration with three roles',
    ],
  },
  S51: {
    blurb:
      'The revenue sharing dashboard shows partner revenue totals, tiers and commissions, with a partners table and commission bars. Sample data from invented partners.',
    bullets: [
      'Revenue, last month vs this month',
      'Partners tab: company, tier',
      'Commissions tab with bars',
    ],
  },
  S52: {
    blurb:
      "The partner dashboard shows a partner's revenue and commissions on four cards, with recent performance and tier benefits. Sample partner figures from a mocked backend.",
    bullets: [
      'Four cards: revenue, commissions and more',
      'Silver tier and active status',
      'Your Tier Benefits listed',
    ],
  },
  S53: {
    blurb:
      'A four-step wizard onboards a partner: company info, business details, branding with a live colour preview, then a review. Sample application, typed but not submitted.',
    bullets: [
      'Step 1, Company Info: name, contact',
      'Step 3, Branding: colours in a preview',
      'Step 4, Review: entered details',
    ],
  },
  S54: {
    blurb:
      'The bulk import page takes pasted CSV rows, parses them and lists a preview of the users with an import button. Sample data; the parse step is mocked and nothing is imported.',
    bullets: [
      'Step 1, Upload CSV: a format example',
      'Sample CSV rows pasted',
      'Step 2, Preview Users (12) listed',
    ],
  },
  S55: {
    blurb:
      'The admin panel gathers user management, feature management and settings in one place, with filters on role and status. Sample data from a mocked admin session.',
    bullets: [
      'Admin Panel: six tool tiles',
      'Role and Status filters narrow users',
      'Feature Management and Admin Settings',
    ],
  },
};
