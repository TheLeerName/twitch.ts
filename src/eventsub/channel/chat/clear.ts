import * as Main from "../../..";

/**
 * ## [channel.chat.clear](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelchatclear)
 * Sends a notification when the broadcaster or one of their moderators clears all messages from the chat room. For example, they use the `/clear` command in chat, call {@link Main.Helix.DeleteChatMessages | Delete Chat Messages} without `message_id`, or turn on Shield Mode with its clear chat setting enabled.

 * **NOTE:** If the user in `user_id` isn't already joined to the chat room, this subscription counts toward that user's [chat join limits](https://dev.twitch.tv/docs/chat/#concurrent-join-limits).

 * **NOTE:** The user in `user_id` must be able to join the broadcaster's chat room. If that user is banned from the channel, or either account is suspended, the subscription request fails with **403 Forbidden**, and an existing subscription is revoked.

 * **NOTE:** With an app access token, if the broadcaster hasn't granted **channel:bot** and the user in `user_id` is no longer one of the broadcaster's moderators, Twitch doesn't revoke the subscription right away. The next time the broadcaster's chat is cleared, Twitch revokes the subscription with status **authorization_revoked** (not **moderator_removed**) instead of sending the notification.

 * ### Authorization
 * Requires `user:read:chat` scope from chatting user. If app access token used, then additionally requires `user:bot` scope from chatting user, and either `channel:bot` scope from broadcaster or moderator status.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.chat.clear";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.chat.clear", version: "1", condition, transport};
}

export interface Condition {
	/** User ID of the channel to receive chat clear events for. */
	broadcaster_user_id: string;
	/** The user ID to read chat as. */
	user_id: string;
}

/**
 * ## [channel.chat.clear](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelchatclear)
 * Sends a notification when a moderator or bot clears all messages from the chat room.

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
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.chat.clear" && message.metadata.subscription_version === "1";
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
}