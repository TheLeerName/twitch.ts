import * as Main from "../../..";
import { Outcome } from "./progress";

/**
 * ## [channel.prediction.lock](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelpredictionlock)
 * Sends a notification when a Prediction is locked on the specified channel, either manually or automatically when its prediction window ends. A Prediction that is resolved or canceled while it's still active is never locked, so no lock notification is sent for it.

 * **NOTE:** The `users`, `channel_points`, and `top_predictors` values are the totals counted when the Prediction locked, and may not include predictions made just before it locked. The final totals are in the {@link Main.EventSub.ChannelPredictionEnd | channel.prediction.end} notification.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:predictions` or `channel:manage:predictions` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:predictions` or `channel:manage:predictions` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.prediction.lock";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.prediction.lock", version: "1", condition, transport};
}

export interface Condition {
	/** The broadcaster user ID of the channel for which “prediction lock” notifications will be received. */
	broadcaster_user_id: string;
}

/**
 * ## [channel.prediction.lock](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelpredictionlock)
 * Sends a notification when a Prediction is locked on the specified channel, either manually or automatically when its prediction window ends. A Prediction that is resolved or canceled while it's still active is never locked, so no lock notification is sent for it.

 * **NOTE:** The `users`, `channel_points`, and `top_predictors` values are the totals counted when the Prediction locked, and may not include predictions made just before it locked. The final totals are in the {@link Main.EventSub.ChannelPredictionEnd | channel.prediction.end} notification.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:predictions` or `channel:manage:predictions` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:predictions` or `channel:manage:predictions` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.prediction.lock" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** Channel Points Prediction ID. */
	id: string;
	/** The requested broadcaster ID. */
	broadcaster_user_id: string;
	/** The requested broadcaster login. */
	broadcaster_user_login: string;
	/** The requested broadcaster display name. */
	broadcaster_user_name: string;
	/** Title for the Channel Points Prediction. */
	title: string;
	/** An array of outcomes for the Channel Points Prediction. */
	outcomes: Outcome[];
	/** The time the Channel Points Prediction started. */
	started_at: string;
	/** The time the Channel Points Prediction was locked. */
	locked_at: string;
}