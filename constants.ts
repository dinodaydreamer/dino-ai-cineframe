import type { CheckboxOption } from './types';

export const CAMERA_ANGLES: CheckboxOption[] = [
  // Shot Sizes - Sắp xếp theo cự ly từ rộng đến hẹp
  { id: 'extreme-wide-shot', label: 'Extreme Wide Shot', description: 'Góc máy rất rộng, nhân vật trông nhỏ bé trong một bối cảnh rộng lớn, thường dùng để thiết lập cảnh.', promptValue: 'extreme wide shot' },
  { id: 'wide-shot', label: 'Wide Shot / Long Shot', description: 'Góc máy quay toàn thân nhân vật từ đầu đến chân, cho thấy bối cảnh xung quanh.', promptValue: 'wide shot' },
  { id: 'medium-shot', label: 'Medium Shot', description: 'Góc máy quay từ thắt lưng trở lên, cho thấy ngôn ngữ cơ thể của nhân vật.', promptValue: 'medium shot' },
  { id: 'close-up', label: 'Close-up Shot', description: 'Khung hình chỉ thấy khuôn mặt hoặc một vật thể ở cự ly gần, nhấn mạnh cảm xúc hoặc chi tiết.', promptValue: 'close-up shot' },
  { id: 'extreme-close-up', label: 'Extreme Close-up', description: 'Góc máy quay đặc tả một chi tiết nhỏ của chủ thể, chẳng hạn như đôi mắt, để tạo ra hiệu ứng mạnh mẽ.', promptValue: 'extreme close-up shot' },

  // Camera Placements & Angles - Các góc máy và vị trí đặc biệt
  { id: 'eye-level', label: 'Eye-Level Shot', description: 'Máy quay ở mức ngang với mắt nhân vật — tạo cảm giác “bình thường”, trung lập.', promptValue: 'eye-level shot' },
  { id: 'high-angle', label: 'High-Angle Shot', description: 'Máy quay đặt cao hơn nhân vật, nhìn xuống — nhân vật có thể bị “nhỏ lại”, mất quyền lực.', promptValue: 'a high-angle shot, with the camera placed significantly above the subject and looking down, making the subject appear smaller and less powerful.' },
  { id: 'low-angle', label: 'Low-Angle Shot', description: 'Máy quay đặt thấp hơn nhân vật, nhìn lên — nhân vật mạnh mẽ hoặc đe dọa hơn.', promptValue: 'a low-angle shot, with the camera placed below the subject and looking up, making the subject appear larger, more powerful, or intimidating.' },
  { id: 'birds-eye', label: 'Flycam / Bird\'s-Eye View', description: 'Góc nhìn từ flycam (drone) trên cao, nhìn thẳng xuống, tạo cảm giác toàn cảnh, hùng vĩ.', promptValue: 'a dramatic flycam shot (drone shot) from a high altitude, looking directly down at the subject, capturing a sweeping top-down perspective of the scene.' },
  { id: 'worms-eye', label: 'Worm’s-Eye View', description: 'Máy quay đặt dưới thấp hơn rất nhiều, nhìn lên rất mạnh — cảm giác cực kì thấp hoặc bé nhỏ.', promptValue: 'a worm\'s-eye view shot, taken from a very low position on the ground and looking straight up, making the subject appear massive and towering.' },
  { id: 'dutch-angle', label: 'Dutch Angle', description: 'Máy quay nghiêng, đường chân trời lệch — tạo cảm giác lật đổ, nhiễu loạn, bất ổn.', promptValue: 'dutch angle shot' },
  { id: 'ots', label: 'Over-the-Shoulder Shot', description: 'Máy quay đặt phía sau vai một nhân vật để nhìn nhân vật khác — sử dụng nhiều trong đối thoại.', promptValue: 'over-the-shoulder shot' },
  { id: 'pov', label: 'Point-of-View Shot', description: 'Máy quay cho thấy “góc nhìn” của một nhân vật — người xem như đang nhìn qua mắt nhân vật.', promptValue: 'point-of-view (POV) shot' },
  { id: 'rear-view', label: 'Rear View / Back Shot', description: 'Máy quay đặt phía sau nhân vật, nhìn từ phía sau — tạo khoảng cách hoặc bí ẩn.', promptValue: 'rear view shot of the subject' },
  { id: 'three-quarter', label: 'Three-Quarter View', description: 'Máy quay ở góc khoảng 45° so với mặt phẳng thẳng của nhân vật.', promptValue: 'three-quarter view of the subject' },
  { id: 'profile', label: 'Profile Shot', description: 'Máy quay đặt ở bên hông nhân vật — nhân vật nhìn ngang màn hình.', promptValue: 'profile shot of the subject' },
];

export const COMPOSITION_RULES: CheckboxOption[] = [
  { id: 'symmetrical', label: 'Symmetrical Framing', description: 'Bố cục cân xứng hai bên — thường tạo cảm giác ổn định, trật tự.', promptValue: 'a perfectly symmetrical composition, where the left and right sides are mirror images of each other, creating a sense of balance and order.' },
  { id: 'asymmetrical', label: 'Asymmetrical Framing', description: 'Bố cục lệch, không cân đối — tạo cảm giác động, bất ổn hoặc nghệ thuật.', promptValue: 'an asymmetrical composition, creating tension and dynamism by intentionally avoiding symmetry.' },
  { id: 'rule-of-thirds', label: 'Rule of Thirds', description: 'Đặt nhân vật hoặc điểm mạnh ở các giao điểm của lưới 3x3.', promptValue: 'a composition that strictly follows the rule of thirds, placing the main subject off-center on one of the grid lines or at an intersection.' },
  { id: 'center', label: 'Center Framing', description: 'Nhân vật hoặc trọng tâm đặt chính giữa khung hình — cảm giác mạnh, trực tiếp.', promptValue: 'the main subject is placed directly in the center of the frame for a powerful, confrontational feel.' },
  { id: 'leading-lines', label: 'Leading Lines', description: 'Dòng/đường dẫn trong khung hình hướng mắt người xem tới trọng tâm.', promptValue: 'a composition with strong leading lines (like a road or fence) that guide the viewer\'s eye towards the subject.' },
  { id: 'frame-in-frame', label: 'Frame Within a Frame', description: 'Dùng cấu trúc để “khung” nhân vật bên trong khung hình lớn hơn.', promptValue: 'a composition that uses natural elements (like a doorway or window) to create a frame around the main subject, adding depth.' },
  { id: 'golden-ratio', label: 'Golden Ratio', description: 'Dùng tỉ lệ vàng để đặt các yếu tố chính — tạo cảm giác hài hòa, nghệ thuật.', promptValue: 'a composition based on the golden ratio (Fibonacci spiral), placing key elements along the spiral for a natural, pleasing arrangement.' },
  { id: 'negative-space', label: 'Negative Space', description: 'Dùng khoảng trống lớn xung quanh chủ thể — tạo cảm giác cô đơn hoặc nhấn mạnh.', promptValue: 'a composition with dramatic use of negative space, where large empty areas surround the subject to create a sense of isolation or emphasis.' },
  { id: 'fill-frame', label: 'Fill the Frame', description: 'Chủ thể chiếm phần lớn khung hình — tạo sự gần gũi, căng thẳng.', promptValue: 'a composition where the subject fills the entire frame, leaving very little background, to create an intimate and intense view.' },
];
