import * as Main from "../../..";

/**
 * ## [channel.vip.add](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelvipadd)
 * Sends a notification when a VIP is removed from the channel, including when the VIP is made a moderator.

 * **NOTE:** Twitch doesn't send this notification when a user's VIP status ends because their account is deleted.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:vips` or `channel:manage:vips` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:vips` or `channel:manage:vips` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.vip.add";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.vip.add", version: "1", condition, transport};
}

export interface Condition {
	/** The User ID of the broadcaster (channel). */
	broadcaster_user_id: string;
}

/**
 * ## [channel.vip.add](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelvipadd)
 * Sends a notification when a VIP is removed from the channel, including when the VIP is made a moderator.

 * **NOTE:** Twitch doesn't send this notification when a user's VIP status ends because their account is deleted.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:vips` or `channel:manage:vips` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:vips` or `channel:manage:vips` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.vip.add" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** The ID of the user who was added as a VIP. */
	user_id: string;
	/** The login of the user who was added as a VIP. */
	user_login: string;
	/** The display name of the user who was added as a VIP. */
	user_name: string;
	/** The ID of the broadcaster. */
	broadcaster_user_id: string;
	/** The login of the broadcaster. */
	broadcaster_user_login: string;
	/** The display name of the broadcaster. */
	broadcaster_user_name: string;
}