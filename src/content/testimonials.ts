export type Testimonial = { quote: string; name: string; role: string; business: string };

// Only real testimonials, added with the client's permission (technical plan, decision 8).
// While this list is empty, the home page doesn't show the section at all.
export const testimonials: Testimonial[] = [];
