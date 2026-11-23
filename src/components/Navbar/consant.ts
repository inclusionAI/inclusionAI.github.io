export interface NavLinkItem {
  label: string;
  to: string;
  external?: boolean;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Landscape", to: "/landscape" },
  { label: "Model", to: "/model" },
  { label: "System", to: "/system" },
  { label: "Research", to: "/research" },
  {
    label: "Insights",
    to: "https://insights.inclusion-ai.org/",
    external: true,
  },
  { label: "Blog", to: "/blog" },
  // { label: "Publication", to: "/publication" },
  { label: "About", to: "/about" },
];

export const ICON_LINKS = [
  {
    href: "https://github.com/inclusionAI",
    alt: "GitHub",
    img: "https://mdn.alipayobjects.com/huamei_u4gqjv/afts/img/zdrXTIVL48IAAAAAAAAAAAAADjNIAQFr/original",
    className: "",
  },
  {
    href: "https://www.modelscope.cn/organization/inclusionAI",
    alt: "ModelScope",
    img: "https://mdn.alipayobjects.com/huamei_u4gqjv/afts/img/Vp8GRaFti38AAAAAAAAAAAAADjNIAQFr/original",
    className: "inclusion",
  },
  {
    href: "https://huggingface.co/inclusionAI",
    alt: "HuggingFace",
    img: "https://mdn.alipayobjects.com/huamei_u4gqjv/afts/img/CljuTr0byUAAAAAAAAAAAAAADjNIAQFr/original",
    className: "",
  },
];
