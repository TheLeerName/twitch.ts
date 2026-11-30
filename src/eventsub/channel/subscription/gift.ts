import * as Main from "../../..";

/**
 * ## [channel.subscription.gift](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscriptiongift)
 * Sends a notification when a user gives one or more gifted subscriptions in a channel.

 * **NOTE:** Gift subscriptions that Twitch sends in the channel also send a notification, for example the gifts that match a viewer's community gift during some gift-matching promotions. In these notifications, `user_id`, `user_login` and `user_name` identify the account that sent the gifts, and `total` is the number of gifts it sent. If the gift being matched was anonymous, those fields are **null** and `is_anonymous` is **true**.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:subscriptions` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:subscriptions` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.subscription.gift";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.subscription.gift", version: "1", condition, transport};
}

export interface Condition {
	/** The broadcaster user ID for the channel you want to get subscription gift notifications for. */
	broadcaster_user_id: string;
}

/**
 * ## [channel.subscription.gift](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscriptiongift)
 * Sends a notification when a user gives one or more gifted subscriptions in a channel.

 * **NOTE:** Gift subscriptions that Twitch sends in the channel also send a notification, for example the gifts that match a viewer's community gift during some gift-matching promotions. In these notifications, `user_id`, `user_login` and `user_name` identify the account that sent the gifts, and `total` is the number of gifts it sent. If the gift being matched was anonymous, those fields are **null** and `is_anonymous` is **true**.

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
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.subscription.gift" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export type PayloadEvent = PayloadEventAnonymous | PayloadEventNotAnonymous;
export interface _PayloadEvent {
	/** The user ID of the user who sent the subscription gift. Set to `null` if it was an anonymous subscription gift. */
	user_id: string | null;
	/** The user login of the user who sent the gift. Set to `null` if it was an anonymous subscription gift. */
	user_login: string | null;
	/** The user display name of the user who sent the gift. Set to `null` if it was an anonymous subscription gift. */
	user_name: string | null;
	/** The broadcaster user ID. */
	broadcaster_user_id: string;
	/** The broadcaster login. */
	broadcaster_user_login: string;
	/** The broadcaster display name. */
	broadcaster_user_name: string;
	/** **Integer**. The number of subscriptions in the subscription gift. */
	total: number;
	/**
	 * The tier of subscriptions in the subscription gift. Valid values are:
	 * - `1000` - First level of paid or Prime subscription.
	 * - `2000` - Second level of paid subscription.
	 * - `3000` - Third level of paid subscription.
	 */
	tier: "1000" | "2000" | "3000";
	/** **Integer**. The number of subscriptions gifted by this user in the channel. This value is `null` for anonymous gifts or if the gifter has opted out of sharing this information. */
	cumulative_total: number | null;
	/** Whether the subscription gift was anonymous. */
	is_anonymous: boolean;
}

export interface PayloadEventAnonymous extends _PayloadEvent {
	is_anonymous: true;
	user_id: null;
	user_login: null;
	user_name: null;
}
export interface PayloadEventNotAnonymous extends _PayloadEvent {
	is_anonymous: false;
	user_id: string;
	user_login: string;
	user_name: string;
}