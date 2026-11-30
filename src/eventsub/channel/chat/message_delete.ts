import * as Main from "../../..";

/**
 * ## [channel.chat.message_delete](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelchatmessage_delete)
 * Sends a notification when the broadcaster or a moderator removes a specific message from the chat room.

 * **NOTE:** If the user in `user_id` isn't already joined to the chat room, this subscription counts toward that user's [chat join limits](https://dev.twitch.tv/docs/chat/#concurrent-join-limits).

 * **NOTE:** The user in `user_id` must be able to join the broadcaster's chat room. If that user is banned from the channel, or either account is suspended, the subscription request fails with **403 Forbidden**, and an existing subscription is revoked.

 * **NOTE:** In a shared chat session, removing a message from the chat it was sent in also removes its copies from the other participating channels' chats. Each of those channels receives its own notification, with its own `broadcaster_user_id`, `broadcaster_user_name` and `broadcaster_user_login`, and the `message_id` of the copy in its chat. Removing a copy removes only that copy.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `user:read:chat` scope. The User ID associated with the token must match the `user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted:
 *   - The `user:read:chat`, `user:bot` scopes for the user represented by the `user_id` event condition.
 *   - The `channel:bot` scope for the user represented by the `broadcaster_user_id` event condition. Not required if the user in `user_id` is the broadcaster or already has moderator status.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.chat.message_delete";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.chat.message_delete", version: "1", condition, transport};
}

export interface Condition {
	/** User ID of the channel to receive chat message delete events for. */
	broadcaster_user_id: string;
	/** The user ID to read chat as. */
	user_id: string;
}

/**
 * ## [channel.chat.message_delete](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelchatmessage_delete)
 * Sends a notification when a moderator removes a specific message.

 * ### Authorization
 * Requires `user:read:chat` scope from chatting user. If app access token used, then additionally requires `user:bot` scope from chatting user, and either `channel:bot` scope from broadcaster or moderator status.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.chat.message_delete" && message.metadata.subscription_version === "1";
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
	/** The ID of the user whose message was deleted. */
	target_user_id: string;
	/** The user name of the user whose message was deleted. */
	target_user_name: string;
	/** The user login of the user whose message was deleted. */
	target_user_login: string;
	/** A UUID that identifies the message that was removed. */
	message_id: string;
}