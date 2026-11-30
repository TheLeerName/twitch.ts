import * as Main from "../../..";

/**
 * ## [channel.charity_campaign.progress](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelcharity_campaignprogress)
 * Sends notifications when progress is made towards the campaign’s goal or when the broadcaster changes the fundraising goal.

 * It’s possible to receive this event before the {@link Main.EventSub.ChannelCharityCampaignStart | Start} event.

 * To get donation information, subscribe to the {@link Main.EventSub.ChannelCharityCampaignDonate | channel.charity_campaign.donate} event.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:charity` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:charity` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.charity_campaign.progress";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.charity_campaign.progress", version: "1", condition, transport};
}

export interface Condition {
	/** The ID of the broadcaster that you want to receive notifications about when their campaign makes progress or is updated. */
	broadcaster_user_id: string;
}

/**
 * ## [channel.charity_campaign.progress](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelcharity_campaignprogress)
 * Sends notifications when progress is made towards the campaign’s goal or when the broadcaster changes the fundraising goal.

 * It’s possible to receive this event before the {@link Main.EventSub.ChannelCharityCampaignStart | Start} event.

 * To get donation information, subscribe to the {@link Main.EventSub.ChannelCharityCampaignDonate | channel.charity_campaign.donate} event.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:charity` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:charity` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.charity_campaign.progress" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** An ID that identifies the charity campaign. */
	id: string;
	/** An ID that identifies the broadcaster that’s running the campaign. */
	broadcaster_user_id: string;
	/** The broadcaster’s login name. */
	broadcaster_user_login: string;
	/** The broadcaster’s display name. */
	broadcaster_user_name: string;
	/** The charity’s name. */
	charity_name: string;
	/** A description of the charity. */
	charity_description: string;
	/** A URL to an image of the charity’s logo. The image’s type is PNG and its size is 100px X 100px. */
	charity_logo: string;
	/** A URL to the charity’s website. */
	charity_website: string;
	/** An object that contains the current amount of donations that the campaign has received. */
	current_amount: {
		/** **Integer**. The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550. */
		value: number;
		/** **Integer**. The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula: `value / 10^decimal_places` */
		decimal_places: number;
		/** The ISO-4217 three-letter currency code that identifies the type of currency in `value`. */
		currency: string;
	};
	/** An object that contains the campaign’s target fundraising goal. */
	target_amount: {
		/** **Integer**. The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550. */
		value: number;
		/** **Integer**. The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula: `value / 10^decimal_places` */
		decimal_places: number;
		/** The ISO-4217 three-letter currency code that identifies the type of currency in `value`. */
		currency: string;
	};
}