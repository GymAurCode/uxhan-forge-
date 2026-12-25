export const legalPages = ['privacy-policy', 'terms', 'delete-account'] as const;
export type LegalPage = typeof legalPages[number];
export type LegalSection = { title: string; paragraphs: string[] };

/** Facts shown on the public account-deletion page. */
export type DeletionFacts = {
  /** One line per category of data removed with the account. */
  removed: { title: string; detail: string }[];
  /** What legitimately survives deletion, and why. */
  retained: { title: string; detail: string }[];
  /** Device-side copies that only the app can remove. */
  onDevice: string[];
  /** How long each step takes. */
  timelines: { label: string; value: string }[];
};

export const legalFacts: Record<string, {
  data: LegalSection[];
  /** Complete, publishable policy sections for apps whose policy is finalized. */
  privacySections?: LegalSection[];
  deletion: string[];
  steps: string[];
  providers: string[];
  deletionFacts?: DeletionFacts;
}> = {
  'taqwa-habit': {
    privacySections: [
      {
        title: 'Who we are and scope of this policy',
        paragraphs: [
          'Taqwa Habit is an Islamic habit and worship tracker developed and operated by Uxhan Forge ("we", "us", "our"). This Privacy Policy explains what information we collect when you use the Taqwa Habit Android app, its backend service and this website, how we use and protect that information, and the choices you have.',
          'You can use parts of the app as a guest, with data kept on your device. Account features such as syncing progress across devices, friends, leagues and leaderboards require an account. By creating an account or using the app, you agree to the handling described in this policy.',
        ],
      },
      {
        title: 'Account information and Google Sign-In',
        paragraphs: [
          'When you create an account we collect your email address, name, username and a hashed password if you sign up with email. You may also add optional profile details such as an avatar image or emoji, gender and bio. We assign your account an internal user ID and a shareable unique ID (for example TQ-XXXXX).',
          'If you choose "Continue with Google", Google provides us with your Google account identifier, verified email address, name and, if available, profile picture URL. We verify the Google ID token on our backend and use those details to create or sign in to your Taqwa Habit account. We never receive or store your Google password. Google processes your sign-in under its own privacy policy.',
        ],
      },
      {
        title: 'Worship records, progress and social features',
        paragraphs: [
          'To provide the tracker we store the content you create: prayer records (including qaza status), habit definitions and completions, Quran reading progress, bookmarks and juz completion, Azkar logs, Tasbeeh counters and sessions, activity and XP/Hasanat history, levels, ranks, streaks, badges, league memberships and participation in challenges and Quran challenges.',
          'If you use social features we store your friends list, friend requests and privacy setting. Your name or username, avatar, level, rank, XP/Hasanat and streak may be visible to other users on leaderboards, in leagues or to friends according to your privacy setting. Setting your profile privacy to "No one" limits social visibility as described in the app, but leaderboard entries needed for league ranking may still show your display name and score.',
        ],
      },
      {
        title: 'Location and prayer times',
        paragraphs: [
          'With your permission, the app reads your device location to calculate prayer times. The coordinates and your selected calculation method are sent to the Aladhan prayer-time API to obtain timings. If you are signed in, your saved location settings (latitude, longitude, city, country, calculation method and automatic-location preference) are also synced to our backend so your timings match across devices.',
          'Location permission is optional. You can refuse it or revoke it at any time and enter a city or coordinates manually; prayer times will still work using your manual choice. We do not track your location in the background.',
        ],
      },
      {
        title: 'Notifications, device storage and permissions',
        paragraphs: [
          'If you enable notifications, we store your notification preferences and a device push token so we can deliver prayer reminders, streak alerts and social notifications through Expo/Google push services. You can turn notifications off in the app or in your device settings.',
          'The app stores settings, cached app data and downloaded Quran recitation audio on your device. Your session token is kept in the device\'s secure storage. Optional permissions such as location, notifications and photo selection are requested only when needed and can be denied or revoked without losing core tracking features.',
        ],
      },
      {
        title: 'Support and direct communications',
        paragraphs: [
          'If you contact support or submit a support ticket, we receive the details you provide, including your email address, message, device/app version information you include and any attachments. We use this information to respond to your request and troubleshoot problems. Please do not send passwords or session tokens to support.',
          'If you use the account deletion page on this website, the email address you submit is sent to our deletion service and stored only as a keyed hash together with a request record. We also process a hashed network identifier and coarse browser details for rate limiting and abuse prevention. We do not store the submitted email address in clear text on the website.',
        ],
      },
      {
        title: 'Advertising and Google AdMob',
        paragraphs: [
          'The Android app displays advertisements through Google Mobile Ads (AdMob). Google and its advertising partners may collect and process information such as your device or advertising identifier, IP address, approximate location derived from IP, device and app information, and ad interaction data to deliver, measure and improve ads and to prevent fraud. Where required by law or Google policy, we use Google\'s User Messaging Platform (UMP) to request and honour your consent choices before ads are requested.',
          'Depending on your consent and region, ads may be personalized or non-personalized. You can manage advertising personalization through your device\'s ad settings, reset or delete your advertising ID where your device supports it, or use the privacy options shown in the app and in Google\'s Ads Settings. We do not share your account email, worship records or prayer history with advertisers.',
        ],
      },
      {
        title: 'How we use information',
        paragraphs: [
          'We use the information described above to: create and authenticate your account, including Google Sign-In; sync and display your worship records, progress and preferences across sessions and devices; calculate prayer times and deliver reminders you enable; provide friends, leagues, challenges and leaderboards; show ads and measure their performance; respond to support requests; protect the service against abuse, fraud and unauthorized access; maintain audit, security and reliability logs; and comply with legal obligations.',
          'Where applicable law requires a legal basis, we rely on performance of our contract with you for core app features, your consent for optional permissions, notifications and personalized advertising, our legitimate interests in operating, securing and improving the service, and legal obligations where relevant. We do not sell your personal information.',
        ],
      },
      {
        title: 'Service providers and when information is shared',
        paragraphs: [
          'We share information with service providers who help us run Taqwa Habit: our cloud hosting and PostgreSQL database providers (including Railway and Vercel for backend and website hosting), Google for Google Sign-In, Google Mobile Ads and push notification delivery, Expo for push notification delivery, and Aladhan for prayer-time calculations. These providers process data on our behalf or as independent controllers under their own terms and privacy policies, and may process data in countries other than yours.',
          'We may also disclose information if required by law, to enforce our Terms, to protect the rights, safety or security of our users or Uxhan Forge, or in connection with a merger, acquisition or sale of assets. Social information you choose to share through friends and leaderboards is visible to other users as described above.',
        ],
      },
      {
        title: 'Data security',
        paragraphs: [
          'We use technical and organizational measures designed to protect your information, including HTTPS/TLS encryption for data in transit, bcrypt password hashing, signed authentication tokens, access controls on our backend and admin systems, rate limiting on sensitive endpoints, and transactional database operations so account deletion either completes fully or not at all.',
          'No method of transmission or storage is completely secure, and we cannot guarantee absolute security. Please keep your password and device secure, do not reuse passwords, and contact us promptly if you believe your account has been compromised.',
        ],
      },
      {
        title: 'Data retention and deletion',
        paragraphs: [
          'We keep your account and app data for as long as your account is active or as needed to provide the service. You can delete your account at any time inside the app under Settings → Account settings (or Danger Zone) → Delete account, or by submitting a request on our public deletion page at uxhanforge.vercel.app/delete-account. We aim to handle website requests within 7 days, and we may need to verify ownership of the account email before completing a request.',
          'When your account is deleted, we remove your account record and the rows that belong to it from the active database in one transaction. Some records are retained as explained on the deletion page: support tickets you already sent stay with support but are detached from your account; deletion request records keep a hashed email and audit details to prevent abuse; aggregated statistics that cannot identify you may remain; and hosting or database providers may keep short-lived operational logs and rotating backups under their own retention schedules. We do not restore deleted accounts from backups. We keep records longer only where required by law.',
        ],
      },
      {
        title: 'Your rights and choices',
        paragraphs: [
          'Depending on where you live, you may have the right to access, correct, export or delete your personal information, object to or restrict certain processing, withdraw consent, and lodge a complaint with your local data protection authority. You can update most profile and preference data directly in the app, control permissions in your device settings, and delete your account in the app or through our deletion page.',
          'To exercise a right or ask a question about your data, email uxhanforge.support@gmail.com from the address linked to your account. We may verify your identity before acting on a request. We will not discriminate against you for exercising your privacy rights.',
        ],
      },
      {
        title: 'Children\'s privacy',
        paragraphs: [
          'Taqwa Habit is not directed to children under 13 (or a higher minimum age where local law applies), and we do not knowingly collect personal information from children without appropriate consent. If you believe a child has provided us with personal information, contact uxhanforge.support@gmail.com and we will take appropriate steps to delete it.',
        ],
      },
      {
        title: 'International processing and changes to this policy',
        paragraphs: [
          'Our service providers may process and store information in countries other than your own, which may have different data protection laws. Where required, we use appropriate safeguards for these transfers.',
          'We may update this Privacy Policy as the app or legal requirements change. When we make material changes we will update the date below and, where appropriate, notify you in the app or by email. Continued use of Taqwa Habit after an update means you accept the revised policy.',
        ],
      },
      {
        title: 'Contact us',
        paragraphs: [
          'Taqwa Habit is developed and operated by Uxhan Forge. For privacy questions, data requests or complaints, email our product support team at uxhanforge.support@gmail.com. For general studio inquiries, contact uxhanforge@gmail.com.',
        ],
      },
    ],
    data: [
      { title: 'Account and worship records', paragraphs: ['Taqwa Habit supports email/password accounts and Google Sign-In. Its backend stores prayer logs, Quran progress, Azkar and Tasbeeh records, habits, progress, achievements and social activity to provide these features across sessions. Profile and progress information can appear in social and leaderboard features according to the app’s privacy settings.'] },
      { title: 'Location and prayer times', paragraphs: ['With location permission, the app obtains coordinates to determine prayer times and sends coordinates and a calculation method to the Aladhan prayer-time service. For signed-in accounts, location settings including coordinates, city and country can also be synced to the app backend. Manual location settings are supported.'] },
      { title: 'Device storage and permissions', paragraphs: ['The app uses device storage for settings and application data and SecureStore for native session credentials. Location, notifications and optional profile-image selection have permission-based flows. Notification preferences and device push tokens support reminders and account notifications.'] },
      { title: 'Advertising and service providers', paragraphs: ['The Android app integrates Google Mobile Ads (AdMob) with Google UMP consent handling. The public Google Play listing identifies the app as containing ads. Advertising data handling depends on the delivered SDK configuration and your consent choices. The backend uses PostgreSQL through Prisma, and the app calls Aladhan for prayer times.'] },
    ],
    deletion: ['Deleting your account removes the account record and every row that belongs to it from the Taqwa Habit database, in one transaction. It is the same operation the app’s Delete account button performs.'],
    steps: ['Open Taqwa Habit and sign in to the account you want to delete.', 'Go to Settings, then Account settings (also listed under Danger Zone).', 'Choose Delete account, read what will be removed, tick the confirmation box and choose Delete permanently.'],
    providers: ['Google Sign-In', 'Google Mobile Ads (AdMob)', 'Aladhan prayer-time API', 'App backend and PostgreSQL (Railway)', 'Vercel website hosting'],
    deletionFacts: {
      removed: [
        { title: 'Account and profile', detail: 'Email address, name, username, password hash, Google account link, avatar, gender and bio.' },
        { title: 'Worship records', detail: 'Prayer logs, habit definitions and completions, Tasbeeh counters and sessions, Azkar records and Quran reading progress and bookmarks.' },
        { title: 'Progress and rewards', detail: 'Hasanat, level, rank, streaks, badge awards, league memberships, challenge participation and Quran challenge progress or rewards.' },
        { title: 'Social links', detail: 'Friendships, friend requests, your own challenges and announcement read state.' },
        { title: 'Notifications and devices', detail: 'Notifications, notification preferences and the push tokens that deliver them to your devices.' },
        { title: 'Preferences', detail: 'Onboarding choices stored on the server, including language, daily Quran goal, prayer calculation method, saved coordinates, city and country.' },
        { title: 'Sessions and resets', detail: 'Password reset tokens and streak-restore records linked to the account.' },
      ],
      retained: [
        { title: 'Support conversations', detail: 'Tickets you already sent stay with support so open issues can be resolved. They are detached from your account and keep no profile or progress data.' },
        { title: 'Deletion request records', detail: 'We keep the request record for audit and abuse prevention. It contains a keyed hash of the submitted email address, the request status, timestamps and staff notes — never the email address in clear text.' },
        { title: 'Aggregated statistics', detail: 'Anonymous, aggregate counts used to understand usage cannot be traced back to you and are not affected.' },
        { title: 'Provider logs and backups', detail: 'Our hosting and database providers keep short-lived operational logs and rotating backups under their own retention settings. A deleted account is not restored from them; they age out of the rotation schedule.' },
        { title: 'Legal obligations', detail: 'If we are required by law to keep a specific record — for example a payment receipt where in-app purchases apply — we keep only that record, only for the required period, isolated from the app.' },
      ],
      onDevice: [
        'Progress copied to your phone, plus saved reminders and Quran reading positions in app storage.',
        'Downloaded Quran recitation audio and its index database.',
        'The signed-in session token in the device keychain, and this device’s push registration.',
      ],
      timelines: [
        { label: 'Request recorded', value: 'Immediately when you submit the form' },
        { label: 'Ownership check', value: 'Support may contact your account email' },
        { label: 'Account removal', value: 'Within 7 days of a confirmed request' },
        { label: 'In-app deletion', value: 'Immediate, including local app data' },
        { label: 'Backups and logs', value: 'Age out under provider retention; not restored' },
      ],
    },
  },
  uxblox: {
    data: [
      { title: 'Offline play and local storage', paragraphs: ['UXBLOX is an upcoming block puzzle game. Its current code stores gameplay and preferences on the device using MMKV. Online features use Supabase when configured.'] },
      { title: 'Online accounts and rankings', paragraphs: ['The current account code supports username and password registration through Supabase Auth using an internal email alias derived from the username. Online profiles and submitted results support leaderboards, seasons and progression. Account identifiers, usernames and ranking information are processed for these features.'] },
      { title: 'Advertising and diagnostics', paragraphs: ['The project includes Google Mobile Ads and Google UMP consent handling. It also includes Sentry diagnostics, initialized when a Sentry DSN is configured, with default personal information collection disabled and performance tracing sampling set to zero. Deployment settings determine which integrations are active.'] },
    ],
    deletion: ['The account deletion function authenticates the current session and deletes the Supabase Auth user. Linked competitive records are configured to be removed through cascading database relations, including profiles, submitted runs, scores and related ranking records. Shared season records are separate. Local device data and provider backups require separate consideration.'],
    steps: ['Open UXBLOX and its account or data settings.', 'Use the app’s Delete my data action while signed in.', 'Complete the confirmation. You can also email support from this page.'],
    providers: ['Supabase Auth and database', 'Google Mobile Ads and UMP', 'Sentry when configured'],
  },
  railbop: {
    data: [
      { title: 'Device gameplay data', paragraphs: ['RailBop is an upcoming train-track puzzle game. Campaign and Daily Challenge progress, coins, cosmetics, achievements, preferences and the local player profile are stored in SQLite on the device. Offline play can be used without an account. The current code provides separate local saves for different accounts and does not automatically merge progress into cloud saves.'] },
      { title: 'Optional accounts and public results', paragraphs: ['Optional accounts use Supabase Auth with a username, recovery email and password. Public profile fields include the username, avatar and account identifier. Verified leaderboard results include completed levels, stars and move totals. Recovery emails are kept out of public profile tables. Native session tokens use Expo SecureStore, while browser previews use browser local storage.'] },
      { title: 'Login protection', paragraphs: ['The username-login service handles sign-in privately and uses keyed hashes of network addresses and normalized usernames for login protection. Expired login limiter entries are cleaned up by subsequent requests after one hour, so idle projects can retain expired entries until traffic resumes. Provider security logs and backups follow the project’s configured retention.'] },
    ],
    deletion: ['The current deletion service verifies the signed-in user and current password before deleting the Supabase Auth account. Linked public profile and leaderboard records are removed by the configured database relations. Current local gameplay is retained as guest progress, and local reset is a separate action. Provider backups can persist until their configured retention expires.'],
    steps: ['Open RailBop’s account settings and choose Delete Account.', 'Enter the current password and confirm deletion.', 'Use local reset separately if you also want to clear progress on the device.'],
    providers: ['Supabase Auth, database and Edge Functions'],
  },
};
