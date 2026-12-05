export type Lang = "KR" | "JP" | "EN";

export const LANGS: readonly Lang[] = ["KR", "JP", "EN"] as const;

export const LANG_TO_HTML_LANG: Record<Lang, string> = {
  KR: "ko",
  JP: "ja",
  EN: "en",
};

export type ExpertiseKey =
  | "production"
  | "creative"
  | "shooting"
  | "edit"
  | "color"
  | "dit";

export const EXPERTISE_ITEMS: readonly { key: ExpertiseKey; label: string }[] = [
  { key: "production", label: "Production" },
  { key: "creative", label: "Creative" },
  { key: "shooting", label: "Shooting" },
  { key: "edit", label: "Edit" },
  { key: "color", label: "Color Grading" },
  { key: "dit", label: "D.I.T" },
] as const;

export type RoleKey =
  | "role_edit"
  | "role_on_set"
  | "role_drone"
  | "role_dit"
  | "role_complex"
  | "role_on_set_edit_color_dit"
  | "role_making"
  | "role_production"
  | "role_pepsi"
  | "role_color"
  | "role_shooting_color"
  | "role_total_edit"
  | "role_assistant_director"
  | "role_shooting"
  | "role_rough_cut"
  | "role_edit_color"
  | "role_camera_crew"
  | "role_shooting_edit";

export type TranslationEntry = Record<ExpertiseKey | RoleKey, string> & {
  hero_cta: string;
  contact_msg: string;
  form_name: string;
  form_phone: string;
  form_email: string;
  form_msg: string;
  form_send: string;
  form_sending: string;
  form_success: string;
  form_error: string;
  form_rate_limited: string;
  play_video: string;
  close_modal: string;
  lang_switcher_label: string;
  filter_label: string;
};

export const translations: Record<Lang, TranslationEntry> = {
  KR: {
    hero_cta: "작품 보기",
    production:
      "기획부터 포스트까지, 영상의 모든 여정에 동행하여 하나의 세계를 완성합니다.",
    creative:
      "당신이 미소 지을 수 있는 순간을 상상하며, 마음을 움직이는 기획을 제안합니다.",
    shooting:
      "당신의 상상이 텍스트를 넘어, 살아 숨 쉬는 이미지로 투영되는 순간을 기록합니다.",
    edit: "어떤 형태의 이야기든, 당신만의 고유한 호흡과 스타일에 맞춰 세밀하게 조각합니다.",
    color:
      "색으로 전하는 이야기. 빛의 미묘한 차이를 읽어 작품만의 독보적인 온도를 찾아냅니다.",
    dit: "당신이 머릿속에 그린 이미지를 현장의 모니터 위로 생생하게 피워냅니다.",
    contact_msg: "모든 궤도를 넘어 당신에게로",
    form_name: "이름",
    form_phone: "연락처",
    form_email: "이메일 주소",
    form_msg: "내용",
    form_send: "문의 보내기",
    form_sending: "전송 중...",
    form_success: "메일을 보냈습니다. 빠르게 확인할게요!",
    form_error: "전송에 실패했습니다. 잠시 후 다시 시도해주세요.",
    form_rate_limited: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요.",
    play_video: "영상 재생",
    close_modal: "영상 창 닫기",
    lang_switcher_label: "언어 선택",
    filter_label: "작품 카테고리 필터",
    role_edit: "편집",
    role_on_set: "현장편집 / 색보정",
    role_drone: "드론",
    role_dit: "D.I.T",
    role_complex: "D.I.T / 편집 / 색보정",
    role_on_set_edit_color_dit: "편집 / 색보정 / 현장편집 / D.I.T",
    role_making: "메이킹 필름",
    role_production: "제작",
    role_pepsi: "현장편집 / D.I.T",
    role_color: "색보정",
    role_shooting_color: "촬영 / 색보정",
    role_total_edit: "종합편집",
    role_assistant_director: "조감독",
    role_shooting: "촬영",
    role_rough_cut: "가편집",
    role_edit_color: "편집 / 색보정",
    role_camera_crew: "촬영팀",
    role_shooting_edit: "촬영 / 편집",
  },
  JP: {
    hero_cta: "作品を見る",
    production:
      "企画から撮影、ポストプロダクションまで。一つひとつの工程に寄り添い、作品の世界観を形にします。",
    creative:
      "見る人の笑顔を思い描きながら、心に届く企画をご提案します。",
    shooting:
      "思い描いたイメージを、光と構図で表現。言葉だけでは伝えきれない想いを、映像に収めます。",
    edit: "作品ならではのリズムとスタイルを大切に、一つひとつのカットを丁寧につなぎ、物語を紡ぎます。",
    color:
      "光と色の繊細なニュアンスを捉え、作品の世界観を引き立てる色調に仕上げます。",
    dit: "撮影現場での映像確認とルックづくりを通じて、思い描いたイメージの実現を支えます。",
    contact_msg: "すべての軌道を越えて、あなたのもとへ",
    form_name: "お名前",
    form_phone: "電話番号",
    form_email: "メールアドレス",
    form_msg: "お問い合わせ内容",
    form_send: "送信する",
    form_sending: "送信中...",
    form_success:
      "お問い合わせを送信しました。内容を確認のうえ、ご連絡いたします。",
    form_error: "送信に失敗しました。しばらくしてからもう一度お試しください。",
    form_rate_limited:
      "送信回数が上限に達しました。しばらくしてからもう一度お試しください。",
    play_video: "動画を再生",
    close_modal: "動画を閉じる",
    lang_switcher_label: "言語選択",
    filter_label: "作品カテゴリーフィルター",
    role_edit: "編集",
    role_on_set: "現場編集 / カラーグレーディング",
    role_drone: "ドローン",
    role_dit: "D.I.T",
    role_complex: "D.I.T / 編集 / カラーグレーディング",
    role_on_set_edit_color_dit: "編集 / カラーグレーディング / 現場編集 / D.I.T",
    role_making: "メイキング映像",
    role_production: "制作",
    role_pepsi: "現場編集 / D.I.T",
    role_color: "カラーグレーディング",
    role_shooting_color: "撮影 / カラーグレーディング",
    role_total_edit: "総合編集",
    role_assistant_director: "助監督",
    role_shooting: "撮影",
    role_rough_cut: "仮編集",
    role_edit_color: "編集 / カラーグレーディング",
    role_camera_crew: "撮影チーム",
    role_shooting_edit: "撮影 / 編集",
  },
  EN: {
    hero_cta: "View Works",
    production:
      "From vision to final frame, we navigate the entire journey to build a complete world.",
    creative:
      "Imagining the moment you'll smile, we design stories that touch the heart.",
    shooting:
      "The moment your imagination transcends text and is projected into living, breathing images.",
    edit: "Whatever the story, we finely sculpt it to match your unique rhythm and style.",
    color:
      "A story told through color. We read the subtle nuances of light to find the unique temperature of your work.",
    dit: "Bringing the images in your mind to vivid life on the on-site monitor.",
    contact_msg: "Beyond every orbit, towards you",
    form_name: "Name",
    form_phone: "Phone",
    form_email: "Email",
    form_msg: "Message",
    form_send: "Send Message",
    form_sending: "Sending...",
    form_success: "Message sent! We'll get back to you soon.",
    form_error: "Failed to send. Please try again later.",
    form_rate_limited: "Too many requests. Please try again shortly.",
    play_video: "Play video",
    close_modal: "Close video",
    lang_switcher_label: "Select language",
    filter_label: "Filter works by category",
    role_edit: "EDIT",
    role_on_set: "ON-SET EDIT / COLOR GRADING",
    role_drone: "DRONE",
    role_dit: "D.I.T",
    role_complex: "D.I.T / EDIT / COLOR GRADING",
    role_on_set_edit_color_dit: "EDIT / COLOR GRADING / ON-SET EDIT / D.I.T",
    role_making: "MAKING FILM",
    role_production: "PRODUCTION",
    role_pepsi: "ON-SET EDIT / D.I.T",
    role_color: "COLOR GRADING",
    role_shooting_color: "CINEMATOGRAPHY / COLOR GRADING",
    role_total_edit: "TOTAL EDIT",
    role_assistant_director: "ASSISTANT DIRECTOR",
    role_shooting: "CINEMATOGRAPHY",
    role_rough_cut: "ROUGH CUT",
    role_edit_color: "EDIT / COLOR GRADING",
    role_camera_crew: "CAMERA CREW",
    role_shooting_edit: "CINEMATOGRAPHY / EDIT",
  },
};
