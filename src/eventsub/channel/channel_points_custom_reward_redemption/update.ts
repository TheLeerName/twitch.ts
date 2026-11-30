import * as Main from "../../..";
import { Reward } from "./add";

/**
 * ## [channel.channel_points_custom_reward_redemption.update](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelchannel_points_custom_reward_redemptionupdate)
 * Sends a notification when the status of a redemption of a channel points custom reward changes on the specified channel, for example when the redemption is marked as **fulfilled** or **canceled**. Changing the status of several redemptions at once sends one notification per redemption.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:redemptions` or `channel:manage:redemptions` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:redemptions` or `channel:manage:redemptions` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.channel_points_custom_reward_redemption.update";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.channel_points_custom_reward_redemption.update", version: "1", condition, transport};
}

export interface Condition {
	/** The broadcaster user ID for the channel you want to receive channel points custom reward redemption update notifications for. */
	broadcaster_user_id: string;
	/** Optional. Specify a reward id to only receive notifications for a specific reward. */
	reward_id?: string;
}

/**
 * ## [channel.channel_points_custom_reward_redemption.update](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelchannel_points_custom_reward_redemptionupdate)
 * Sends a notification when the status of a redemption of a channel points custom reward changes on the specified channel, for example when the redemption is marked as **fulfilled** or **canceled**. Changing the status of several redemptions at once sends one notification per redemption.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:redemptions` or `channel:manage:redemptions` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:redemptions` or `channel:manage:redemptions` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.channel_points_custom_reward_redemption.update" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** The redemption identifier. */
	id: string;
	/** The requested broadcaster ID. */
	broadcaster_user_id: string;
	/** The requested broadcaster login. */
	broadcaster_user_login: string;
	/** The requested broadcaster display name. */
	broadcaster_user_name: string;
	/** User ID of the user that redeemed the reward. */
	user_id: string;
	/** Login of the user that redeemed the reward. */
	user_login: string;
	/** Display name of the user that redeemed the reward. */
	user_name: string;
	/** The user input provided. Empty string if not provided. */
	user_input: string;
	/** Will be `fulfilled` or `canceled`. */
	status: "fulfilled" | "canceled";
	/** Basic information about the reward that was redeemed, at the time it was redeemed. */
	reward: Reward;
	/** RFC3339 timestamp of when the reward was redeemed. */
	redeemed_at: string;
}