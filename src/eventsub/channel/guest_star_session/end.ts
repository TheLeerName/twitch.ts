import * as Main from "../../..";

/**
 * ## [channel.guest_star_session.end](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelguest_star_sessionend)
 * Sends a notification when a running Guest Star session is ended by the host, or automatically by the system.

 * Twitch sends the notification for the host's channel and for the channel of each other broadcaster collaborating with the host when the session ends. Use `host_user_id` to identify the host. Notifications about the same session share a `session_id`.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.guest_star_session.end";
	version: "beta";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.guest_star_session.end", version: "beta", condition, transport};
}

export interface Condition {
	/** The broadcaster user ID of the channel hosting the Guest Star Session */
	broadcaster_user_id: string;
	/** The user ID of the moderator or broadcaster of the specified channel. */
	moderator_user_id: string;
}

/**
 * ## [channel.guest_star_session.end](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelguest_star_sessionend)
 * Sends a notification when a running Guest Star session is ended by the host, or automatically by the system.

 * Twitch sends the notification for the host's channel and for the channel of each other broadcaster collaborating with the host when the session ends. Use `host_user_id` to identify the host. Notifications about the same session share a `session_id`.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.guest_star_session.end" && message.metadata.subscription_version === "beta";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** The non-host broadcaster user ID. */
	broadcaster_user_id: string;
	/** The non-host broadcaster display name. */
	broadcaster_user_name: string;
	/** The non-host broadcaster login. */
	broadcaster_user_login: string;
	/** ID representing the unique session that was started. */
	session_id: string;
	/** RFC3339 timestamp indicating the time the session began. */
	started_at: string;
	/** RFC3339 timestamp indicating the time the session ended. */
	ended_at: string;
	/** User ID of the host channel. */
	host_user_id: string;
	/** The host display name. */
	host_user_name: string;
	/** The host login. */
	host_user_login: string;
}