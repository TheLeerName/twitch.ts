import * as Main from "../../..";

/**
 * ## [channel.subscription.end](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscriptionend)
 * Sends a notification when a subscription to the specified channel ends. Most subscriptions end when their subscribed period runs out without being renewed, but a subscription can also end early, for example when it's refunded. The user may still be subscribed to the channel. For example, when a gift subscription is followed by a paid subscription, or when the user upgrades to a higher tier, the earlier subscription ends separately. To check whether the user is still subscribed, use {@link Main.Helix.GetBroadcasterSubscriptions | Get Broadcaster Subscriptions}.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:subscriptions` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:subscriptions` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.subscription.end";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.subscription.end", version: "1", condition, transport};
}

export interface Condition {
	/** The broadcaster user ID for the channel you want to get subscription end notifications for. */
	broadcaster_user_id: string;
}

/**
 * ## [channel.subscription.end](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscriptionend)
 * Sends a notification when a subscription to the specified channel ends. Most subscriptions end when their subscribed period runs out without being renewed, but a subscription can also end early, for example when it's refunded. The user may still be subscribed to the channel. For example, when a gift subscription is followed by a paid subscription, or when the user upgrades to a higher tier, the earlier subscription ends separately. To check whether the user is still subscribed, use {@link Main.Helix.GetBroadcasterSubscriptions | Get Broadcaster Subscriptions}.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:subscriptions` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:subscriptions` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.subscription.end" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** The user ID for the user whose subscription ended. */
	user_id: string;
	/** The user login for the user whose subscription ended. */
	user_login: string;
	/** The user display name for the user whose subscription ended. */
	user_name: string;
	/** The broadcaster user ID. */
	broadcaster_user_id: string;
	/** The broadcaster login. */
	broadcaster_user_login: string;
	/** The broadcaster display name. */
	broadcaster_user_name: string;
	/** The tier of the subscription that ended. Valid values are `1000`, `2000`, and `3000`. */
	tier: "1000" | "2000" | "3000";
	/** Whether the subscription was a gift. */
	is_gift: boolean;
}