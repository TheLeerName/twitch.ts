import * as Main from "../../..";

/**
 * ## [channel.suspicious_user.update](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsuspicious_userupdate)
 * Sends a notification when the broadcaster or one of their moderators manually changes a user's suspicious user status in the broadcaster's channel: marking the user as monitored or restricted, or removing the status. For example, calling {@link Main.Helix.AddSuspiciousStatusToChatUser | Add Suspicious Status to Chat User} or {@link Main.Helix.RemoveSuspiciousStatusFromChatUser | Remove Suspicious Status From Chat User} sends this notification. Twitch doesn't send it when it changes a user's status automatically, such as when it detects a likely ban evader or the user is banned in a channel that shares bans with this one.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `moderator:read:suspicious_users` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `moderator:read:suspicious_users` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.suspicious_user.update";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.suspicious_user.update", version: "1", condition, transport};
}

export interface Condition {
	/** The ID of a user that has permission to moderate the broadcaster’s channel and has granted your app permission to subscribe to this subscription type. */
	moderator_user_id: string;
	/** The broadcaster you want to get chat unban request notifications for. */
	broadcaster_user_id: string;
}

/**
 * ## [channel.suspicious_user.update](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsuspicious_userupdate)
 * Sends a notification when the broadcaster or one of their moderators manually changes a user's suspicious user status in the broadcaster's channel: marking the user as monitored or restricted, or removing the status. For example, calling {@link Main.Helix.AddSuspiciousStatusToChatUser | Add Suspicious Status to Chat User} or {@link Main.Helix.RemoveSuspiciousStatusFromChatUser | Remove Suspicious Status From Chat User} sends this notification. Twitch doesn't send it when it changes a user's status automatically, such as when it detects a likely ban evader or the user is banned in a channel that shares bans with this one.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `moderator:read:suspicious_users` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `moderator:read:suspicious_users` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.suspicious_user.update" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** The ID of the channel where the treatment for a suspicious user was updated. */
	broadcaster_user_id: string;
	/** The display name of the channel where the treatment for a suspicious user was updated. */
	broadcaster_user_name: string;
	/** The Login of the channel where the treatment for a suspicious user was updated. */
	broadcaster_user_login: string;
	/** The ID of the moderator that updated the treatment for a suspicious user. */
	moderator_user_id: string;
	/** The display name of the moderator that updated the treatment for a suspicious user. */
	moderator_user_name: string;
	/** The login of the moderator that updated the treatment for a suspicious user. */
	moderator_user_login: string;
	/** The ID of the suspicious user whose treatment was updated. */
	user_id: string;
	/** The display name of the suspicious user whose treatment was updated. */
	user_name: string;
	/** The login of the suspicious user whose treatment was updated. */
	user_login: string;
	/** The status set for the suspicious user. Can be the following: `no_treatment`, `active_monitoring`, or `restricted`. */
	low_trust_status: "no_treatment" | "active_monitoring" | "restricted";
}