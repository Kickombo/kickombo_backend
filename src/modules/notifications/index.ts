// Public contract of the notifications module: import only from here (docs/rules/0003).
import "./events";
export { createNotificationsModule } from "./module";
export type { NotificationsDependencies, NotificationsModule } from "./module";
