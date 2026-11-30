import * as Main from "../../..";

/**
 * ## [channel.subscription.message](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscriptionmessage)
 * Sends a notification when a user shares their resubscription in a specific channel's chat, with or without a message. In some cases, Twitch also posts a resubscription notice on its own when a user who has subscribed to the channel before starts a new subscription to it. That notice also sends this notification, with an empty message.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:subscriptions` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:subscriptions` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.subscription.message";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.subscription.message", version: "1", condition, transport};
}

export interface Condition {
	/** The broadcaster user ID for the channel you want to get resubscription chat message notifications for. */
	broadcaster_user_id: string;
}

/**
 * ## [channel.subscription.message](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscriptionmessage)
 * Sends a notification when a user shares their resubscription in a specific channel's chat, with or without a message. In some cases, Twitch also posts a resubscription notice on its own when a user who has subscribed to the channel before starts a new subscription to it. That notice also sends this notification, with an empty message.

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
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.subscription.message" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** The user ID of the user who sent a resubscription chat message. */
	user_id: string;
	/** The user login of the user who sent a resubscription chat message. */
	user_login: string;
	/** The user display name of the user who a resubscription chat message. */
	user_name: string;
	/** The broadcaster user ID. */
	broadcaster_user_id: string;
	/** The broadcaster login. */
	broadcaster_user_login: string;
	/** The broadcaster display name. */
	broadcaster_user_name: string;
	/**
	 * The tier of the user's subscription. Valid values are:
	 * - `1000` - First level of paid or Prime subscription.
	 * - `2000` - Second level of paid subscription.
	 * - `3000` - Third level of paid subscription.
	 */
	tier: "1000" | "2000" | "3000";
	/** An object that contains the resubscription message and emote information needed to recreate the message. */
	message: {
		/** The text of the resubscription chat message. */
		text: string;
		/** An array that includes the emote ID and start and end positions for where the emote appears in the text. */
		emotes: Emote[];
	};
	/** **Integer**. The total number of months the user has been subscribed to the channel. */
	cumulative_months: number;
	/** **Integer**. The number of consecutive months the user’s current subscription has been active. This value is `null` if the user has opted out of sharing this information. */
	streak_months: number | null;
	/** **Integer**. The month duration of the subscription. */
	duration_months: number;
}

export interface Emote {
	/** **Integer**. The index of where the Emote starts in the text. */
	begin: number;
	/** **Integer**. The index of where the Emote ends in the text. */
	end: number;
	/** The emote ID. */
	id: string;
}