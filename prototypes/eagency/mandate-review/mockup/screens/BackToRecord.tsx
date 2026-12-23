import { Icon } from "../../shared/components/Icon";
import { reviewName } from "../../shared/rules/reviews";
import type { Review } from "../../shared/types";

export function BackToRecord({ review }: { review: Review }) {
  return <a className="back" href={`#record/${review.id}`}><Icon name="chevron_left" />Back to {reviewName(review)}</a>;
}
