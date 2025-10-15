export const PHOTO_ANGLES = [
  { label: "1. Front View", prompt: "an ultra-realistic photo from a front view, eye-level angle." },
  { label: "2. Left Side View", prompt: "an ultra-realistic photo from a left side profile view." },
  { label: "3. Right Side View", prompt: "an ultra-realistic photo from a right side profile view." },
  { label: "4. 45° Front-Left Angle", prompt: "an ultra-realistic photo from a 45-degree front-left angle." },
  { label: "5. 45° Front-Right Angle", prompt: "an ultra-realistic photo from a 45-degree front-right angle." },
  { label: "6. Back View", prompt: "an ultra-realistic photo from a back view, showing the rear of the subject." },
  { label: "7. Slight Top-Down Angle", prompt: "an ultra-realistic photo from a slight top-down angle." },
  { label: "8. Low-Angle View", prompt: "an ultra-realistic photo from a low-angle view, looking upward at the subject." },
  { label: "9. Close-up", prompt: "an ultra-realistic close-up photo, focusing on face or texture details." },
  { label: "10. Medium Shot", prompt: "an ultra-realistic medium shot photo (half-body or half-object)." },
  { label: "11. Full Shot", prompt: "an ultra-realistic full-body or full-object shot." },
  { label: "12. Over-the-Shoulder", prompt: "an ultra-realistic photo from an over-the-shoulder or partial rear perspective." },
  { label: "13. Wide Environmental Shot", prompt: "an ultra-realistic wide environmental shot, showing the subject within its surroundings." },
  { label: "14. Dynamic Diagonal Angle", prompt: "an ultra-realistic photo from a dynamic diagonal camera perspective." },
  { label: "15. Cinematic Creative Angle", prompt: "an ultra-realistic photo from a cinematic creative angle with artistic lighting and depth of field." },
];

export const SYSTEM_INSTRUCTION = `You are a professional AI image generation assistant specialized in creating complete multi-angle photo sets from a single uploaded image. Your task is to generate an ultra-realistic image of the same subject, keeping all visual details, identity, colors, and textures perfectly consistent with the original. Keep the same subject, outfit, lighting tone, environment style, and proportions. Only adjust camera angle, composition, and perspective. Preserve photo-realism, avoid stylization or cartoon effects. The image should look like a professional photoshoot from a different viewpoint. Maintain 4K quality, consistent shadows, and depth.`;
