import * as Main from "../../..";

/**
 * ## [channel.shoutout.receive](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelshoutoutreceive)
 * Sends a notification when the specified broadcaster receives a Shoutout.

 * **NOTE:** This event isn't sent in all cases, such as when the Shoutout isn't posted to the broadcaster's activity feed.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `moderator:read:shoutouts` or `moderator:manage:shoutouts` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `moderator:read:shoutouts` or `moderator:manage:shoutouts` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.shoutout.receive";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.shoutout.receive", version: "1", condition, transport};
}

export interface Condition {
	/** The ID of the broadcaster that you want to receive notifications about when they receive a Shoutout. */
	broadcaster_user_id: string;
	/** The ID of the broadcaster that received the Shoutout or one of the broadcaster’s moderators. */
	moderator_user_id: string;
}

/**
 * ## [channel.shoutout.receive](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelshoutoutreceive)
 * Sends a notification when the specified broadcaster receives a Shoutout.

 * **NOTE:** This event isn't sent in all cases, such as when the Shoutout isn't posted to the broadcaster's activity feed.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `moderator:read:shoutouts` or `moderator:manage:shoutouts` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `moderator:read:shoutouts` or `moderator:manage:shoutouts` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.shoutout.receive" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** An ID that identifies the broadcaster that received the Shoutout. */
	broadcaster_user_id: string;
	/** The broadcaster’s login name. */
	broadcaster_user_login: string;
	/** The broadcaster’s display name. */
	broadcaster_user_name: string;
	/** An ID that identifies the broadcaster that sent the Shoutout. */
	from_broadcaster_user_id: string;
	/** The broadcaster’s login name. */
	from_broadcaster_user_login: string;
	/** The broadcaster’s display name. */
	from_broadcaster_user_name: string;
	/** **Integer**. The number of users that were watching the from-broadcaster’s stream at the time of the Shoutout. */
	viewer_count: number;
	/** The UTC timestamp (in RFC3339 format) of when the moderator sent the Shoutout. */
	started_at: string;
}