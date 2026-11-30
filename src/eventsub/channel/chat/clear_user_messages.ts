import * as Main from "../../..";

/**
 * ## [channel.chat.clear_user_messages](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelchatclear_user_messages)
 * Sends a notification when a user is banned or put in a timeout, which clears all of that user's messages from chat.

 * **NOTE:** If the user in `user_id` isn't already joined to the chat room, this subscription counts toward that user's [chat join limits](https://dev.twitch.tv/docs/chat/#concurrent-join-limits).

 * **NOTE:** The user in `user_id` must be able to join the broadcaster's chat room. If that user is banned from the channel, or either account is suspended, the subscription request fails with **403 Forbidden**, and an existing subscription is revoked. Putting that user in a timeout doesn't affect the subscription.

 * **NOTE:** During a shared chat session, a ban or timeout in any channel in the session sends this notification for every channel in the session. In each notification, `broadcaster_user_id` is the channel the subscription is for, which may not be the channel where the user in `target_user_id` was banned or put in a timeout. The payload doesn't identify that channel.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `user:read:chat` scope. The User ID associated with the token must match the `user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted:
 *   - The `user:read:chat`, `user:bot` scopes for the user represented by the `user_id` event condition.
 *   - The `channel:bot` scope for the user represented by the `broadcaster_user_id` event condition. Not required if the user in `user_id` is the broadcaster or already has moderator status.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.chat.clear_user_messages";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.chat.clear_user_messages", version: "1", condition, transport};
}

export interface Condition {
	/** User ID of the channel to receive chat clear user messages events for. */
	broadcaster_user_id: string;
	/** The user ID to read chat as. */
	user_id: string;
}

/**
 * ## [channel.chat.clear_user_messages](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelchatclear_user_messages)
 * Sends a notification when a user is banned or put in a timeout, which clears all of that user's messages from chat.

 * **NOTE:** If the user in `user_id` isn't already joined to the chat room, this subscription counts toward that user's [chat join limits](https://dev.twitch.tv/docs/chat/#concurrent-join-limits).

 * **NOTE:** The user in `user_id` must be able to join the broadcaster's chat room. If that user is banned from the channel, or either account is suspended, the subscription request fails with **403 Forbidden**, and an existing subscription is revoked. Putting that user in a timeout doesn't affect the subscription.

 * **NOTE:** During a shared chat session, a ban or timeout in any channel in the session sends this notification for every channel in the session. In each notification, `broadcaster_user_id` is the channel the subscription is for, which may not be the channel where the user in `target_user_id` was banned or put in a timeout. The payload doesn't identify that channel.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `user:read:chat` scope. The User ID associated with the token must match the `user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted:
 *   - The `user:read:chat`, `user:bot` scopes for the user represented by the `user_id` event condition.
 *   - The `channel:bot` scope for the user represented by the `broadcaster_user_id` event condition. Not required if the user in `user_id` is the broadcaster or already has moderator status.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.chat.clear_user_messages" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** The broadcaster user ID. */
	broadcaster_user_id: string;
	/** The broadcaster display name. */
	broadcaster_user_name: string;
	/** The broadcaster login. */
	broadcaster_user_login: string;
	/** The ID of the user that was banned or put in a timeout. All of their messages are deleted. */
	target_user_id: string;
	/** The user name of the user that was banned or put in a timeout. */
	target_user_name: string;
	/** The user login of the user that was banned or put in a timeout. */
	target_user_login: string;
}