import { CompanyLogo } from "./components/CompanyLogo";
import { ManufacturerLogoCard } from "./components/ManufacturerLogoCard";

const COMPANY_INTRO = [
  "1997년부터 산업용 밸브, 피팅, 플랜지, 조인트를 전문적으로 공급해 왔습니다.",
  "발전소, 조선, 플랜트, 건설, 제조업 현장의 다양한 요구에 대응하며 신속한 납기와 합리적인 공급을 위해 노력하고 있습니다.",
  "다양한 제조사 및 협력 네트워크를 기반으로 고객이 원하는 규격과 수량을 안정적으로 공급합니다.",
] as const;

const INDUSTRIES = [
  "발전소",
  "조선",
  "플랜트",
  "건설",
  "제조업",
] as const;

const PRODUCT_CATEGORIES = [
  {
    code: "VALVE",
    title: "밸브",
    image: "/products/valve.svg",
    items: [
      "주철",
      "단조",
      "주강",
      "스테인리스",
      "청동",
      "황동",
      "버터플라이",
      "소방용",
      "PSV",
      "PRV",
      "TRAP",
    ],
  },
  {
    code: "FITTING",
    title: "피팅",
    image: "/products/fitting.svg",
    items: ["저압 나사식", "용접식", "고압 단조"],
  },
  {
    code: "FLANGE",
    title: "플랜지",
    image: "/products/flange.svg",
    items: ["KS", "JIS", "ANSI", "DIN"],
  },
  {
    code: "JOINT",
    title: "조인트",
    image: "/products/joint.svg",
    items: [
      "멀티조인트",
      "그루브조인트",
      "플렉시블조인트",
      "고무컨넥터",
      "이중압착식",
    ],
  },
] as const;

const STRENGTHS = [
  {
    title: "1997년 설립",
    desc: "27년 이상 축적된 산업 유통 경험과 현장 이해를 바탕으로 운영합니다.",
  },
  {
    title: "납기 우선 대응",
    desc: "긴급 수요와 현장 일정에 맞춰 신속한 조달·출고를 지원합니다.",
  },
  {
    title: "규격·재질 대응",
    desc: "KS · JIS · ANSI · DIN 등 다양한 규격과 재질 라인업을 제공합니다.",
  },
  {
    title: "B2B 전문 유통",
    desc: "발전·조선·플랜트·건설·제조 현장 중심의 안정적 공급 체계를 유지합니다.",
  },
] as const;

const MANUFACTURERS = [
  { name: "KITZ", category: "Valve", region: "Japan" },
  { name: "TOYO", category: "Valve", region: "Japan" },
  { name: "YOSHITAKE", category: "Trap / Valve", region: "Japan" },
  { name: "KOREA VALVE", category: "Industrial Valve", region: "Korea" },
  { name: "DONG-A", category: "Fitting", region: "Korea" },
  { name: "SAMYOUNG", category: "Flange", region: "Korea" },
  { name: "FLEXO", category: "Joint", region: "Korea" },
  { name: "STANDARD", category: "KS / JIS", region: "Standard" },
] as const;

const SECTION_PY = "py-14 sm:py-16 md:py-20 lg:py-24";
const SECTION_PX = "px-5 sm:px-6 lg:px-8";

function SectionHeading({
  label,
  title,
  description,
  light = false,
}: {
  label: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className="section-label">{label}</p>
      <h2
        className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${
          light ? "text-white" : "text-[#1F2937]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 text-sm leading-7 sm:text-base sm:leading-8 ${
            light ? "text-gray-300" : "text-[#6B7280]"
          }`}
        >
          {description}
        </p>
      ) : null}
      <div className="mt-4 h-1 w-12 bg-[#8A5A5A]" aria-hidden />
    </div>
  );
}

function QuoteInquiryButton({
  className = "",
  fullWidth = false,
}: {
  className?: string;
  fullWidth?: boolean;
}) {
  return (
    <a
      href="#contact"
      className={`inline-flex items-center justify-center bg-[#8A5A5A] px-5 py-3 text-sm font-bold text-white ${fullWidth ? "w-full" : ""} ${className}`}
    >
      견적문의
    </a>
  );
}

export default function Home() {
  return (
    <div className="industrial-bg min-h-screen text-[#1F2937]">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-[#D1D5DB] bg-white">
        <div
          className={`mx-auto flex w-full max-w-7xl items-center justify-between gap-3 ${SECTION_PX} py-3.5 sm:py-4`}
        >
          <a href="#" className="min-w-0 shrink">
            <CompanyLogo compact />
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {[
              ["회사소개", "#company"],
              ["제품분류", "#products"],
              ["제조사", "#manufacturers"],
              ["문의", "#contact"],
              ["오시는길", "#location"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium text-[#6B7280] hover:text-[#1F2937]"
              >
                {label}
              </a>
            ))}
          </nav>

          <QuoteInquiryButton className="shrink-0 px-4 py-2.5 text-xs sm:text-sm" />
        </div>
      </header>

      {/* Heritage strip */}
      <div className="border-b border-[#D1D5DB] bg-white">
        <div
          className={`mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 ${SECTION_PX} py-3 text-center text-xs font-medium text-[#6B7280] sm:text-sm`}
        >
          <span className="font-bold text-[#8A5A5A]">1997년 설립</span>
          <span className="hidden h-3 w-px bg-[#D1D5DB] sm:inline" />
          <span>산업용 밸브 · 피팅 · 플랜지 · 조인트 전문 유통</span>
          <span className="hidden h-3 w-px bg-[#D1D5DB] md:inline" />
          <span className="hidden md:inline">부산 사상구 · B2B 공급</span>
        </div>
      </div>

      {/* Hero */}
      <section className="industrial-bg-dark border-b-4 border-[#8A5A5A] text-white">
        <div className={`mx-auto w-full max-w-7xl ${SECTION_PX} ${SECTION_PY}`}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9CA3AF]">
                Jinwoo Valve Trading Co. · Since 1997
              </p>
              <h1 className="mt-4 text-[1.75rem] font-bold leading-[1.25] tracking-tight sm:mt-5 sm:text-4xl lg:text-5xl xl:text-[3.1rem]">
                산업용 밸브 · 피팅 · 플랜지 · 조인트
                <span className="mt-2 block text-[#D1D5DB] sm:mt-3">
                  전문 공급
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-300 sm:mt-6 sm:text-lg">
                신속한 납기 대응과 합리적인 공급 네트워크를 제공합니다.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
                <QuoteInquiryButton className="px-8 py-3.5" />
                <a
                  href="#products"
                  className="inline-flex items-center justify-center border border-gray-500 px-8 py-3.5 text-sm font-bold text-white"
                >
                  제품 분류 보기
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="border border-gray-600 bg-[#111827]/90">
                <div className="border-b border-gray-600 bg-[#8A5A5A] px-4 py-2.5 text-xs font-bold uppercase tracking-wider">
                  Company Profile
                </div>
                <dl className="divide-y divide-gray-700">
                  {[
                    ["회사명", "진우밸브상사"],
                    ["영문명", "Jinwoo Valve Trading Co."],
                    ["설립", "1997"],
                    ["소재지", "부산광역시 사상구"],
                    ["주력품목", "Valve · Fitting · Flange · Joint"],
                  ].map(([dt, dd]) => (
                    <div
                      key={dt}
                      className="grid grid-cols-[80px_1fr] gap-2 px-4 py-3 text-sm sm:grid-cols-[88px_1fr] sm:gap-3"
                    >
                      <dt className="font-medium text-gray-400">{dt}</dt>
                      <dd className="font-semibold text-white">{dd}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-px border border-gray-600 bg-gray-600 sm:mt-14 sm:grid-cols-4">
            {[
              { k: "설립", v: "1997" },
              { k: "경력", v: "27년+" },
              { k: "주력", v: "산업용 밸브" },
              { k: "대응", v: "납기 · 규격" },
            ].map((stat) => (
              <div
                key={stat.k}
                className="bg-[#111827] px-4 py-5 text-center sm:px-6 sm:py-6"
              >
                <div className="text-[10px] font-medium uppercase tracking-wider text-gray-400 sm:text-xs">
                  {stat.k}
                </div>
                <div className="mt-1 text-base font-bold text-white sm:text-xl">
                  {stat.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main>
        {/* Company Introduction */}
        <section id="company" className="border-b border-[#D1D5DB] bg-white">
          <div className={`mx-auto w-full max-w-7xl ${SECTION_PX} ${SECTION_PY}`}>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <SectionHeading label="About Us" title="회사소개" />
                <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
                  {COMPANY_INTRO.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 12)}
                      className="text-sm leading-7 text-[#6B7280] sm:text-base sm:leading-8"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2 sm:mt-8">
                  {INDUSTRIES.map((industry) => (
                    <span
                      key={industry}
                      className="border border-[#D1D5DB] bg-[#F8F8F8] px-3 py-1.5 text-xs font-semibold text-[#1F2937]"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="grid gap-px border border-[#D1D5DB] bg-[#D1D5DB] sm:grid-cols-2">
                  {STRENGTHS.map((item) => (
                    <div key={item.title} className="bg-white p-5 sm:p-7">
                      <h3 className="text-sm font-bold text-[#8A5A5A]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#6B7280]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Categories */}
        <section id="products" className="border-b border-[#D1D5DB]">
          <div className={`mx-auto w-full max-w-7xl ${SECTION_PX} ${SECTION_PY}`}>
            <SectionHeading
              label="Products"
              title="제품분류"
              description="산업 현장에서 요구되는 규격·재질·압력 조건에 맞춰 카테고리별 품목을 공급합니다."
            />

            <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-2 lg:gap-8">
              {PRODUCT_CATEGORIES.map((cat) => (
                <article
                  key={cat.code}
                  className="border border-[#D1D5DB] bg-white"
                >
                  <div className="relative aspect-[5/2] w-full overflow-hidden border-b border-[#D1D5DB] bg-[#ECECEC]">
                    <img
                      src={cat.image}
                      alt={`${cat.title} 제품 카테고리`}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <header className="flex items-stretch border-b border-[#D1D5DB]">
                    <div className="flex w-[72px] shrink-0 items-center justify-center bg-[#1F2937] text-[10px] font-bold tracking-widest text-white sm:w-24 sm:text-xs">
                      {cat.code}
                    </div>
                    <div className="flex flex-1 items-center justify-between gap-3 border-l border-[#D1D5DB] bg-[#F8F8F8] px-4 py-3.5 sm:px-5 sm:py-4">
                      <h3 className="text-base font-bold text-[#1F2937] sm:text-lg">
                        {cat.title}
                      </h3>
                      <span className="shrink-0 text-xs font-medium text-[#6B7280]">
                        {cat.items.length} 품목
                      </span>
                    </div>
                  </header>
                  <ul className="grid grid-cols-2 gap-px bg-[#E5E7EB] sm:grid-cols-3">
                    {cat.items.map((name) => (
                      <li
                        key={name}
                        className="bg-white px-4 py-3 text-sm text-[#1F2937]"
                      >
                        <span className="mr-2 inline-block h-1.5 w-1.5 bg-[#8A5A5A]" />
                        {name}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Manufacturer logo cards */}
        <section
          id="manufacturers"
          className="border-b border-[#D1D5DB] bg-white"
        >
          <div className={`mx-auto w-full max-w-7xl ${SECTION_PX} ${SECTION_PY}`}>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                label="Manufacturers"
                title="제조사 로고"
                description="국내외 주요 제조사 및 브랜드와의 협력을 통해 다양한 규격과 재질의 제품을 조달합니다."
              />
              <p className="max-w-md text-xs leading-6 text-[#6B7280] lg:text-right">
                아래 제조사명은 협력·취급 품목 범주를 나타냅니다. 실제 로고
                이미지는 교체 가능하며, 상세 취급 브랜드는 견적 문의 시
                안내드립니다.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {MANUFACTURERS.map((m) => (
                <ManufacturerLogoCard key={m.name} {...m} />
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-b border-[#D1D5DB]">
          <div className={`mx-auto w-full max-w-7xl ${SECTION_PX} ${SECTION_PY}`}>
            <SectionHeading
              label="Contact"
              title="문의 및 견적"
              description="제품 규격, 재질, 수량, 납기 일정을 알려주시면 신속히 안내드립니다."
            />

            <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <div className="border border-[#D1D5DB] bg-white">
                  <div className="border-b border-[#D1D5DB] bg-[#1F2937] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white sm:px-5">
                    Contact Information
                  </div>
                  <div className="divide-y divide-[#E5E7EB]">
                    {[
                      {
                        label: "주소",
                        value: "부산광역시 사상구 새벽시장로 63번길 46",
                      },
                      {
                        label: "전화",
                        value: "051-326-8137",
                        href: "tel:051-326-8137",
                      },
                      { label: "팩스", value: "051-326-8138" },
                      {
                        label: "이메일",
                        value: "wlsdnqofqm@daum.net",
                        href: "mailto:wlsdnqofqm@daum.net",
                      },
                      {
                        label: "영업시간",
                        value: "평일 09:00 – 18:00 (토·일·공휴일 휴무)",
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-1 px-4 py-4 sm:grid-cols-[100px_1fr] sm:gap-4 sm:px-5"
                      >
                        <div className="text-xs font-semibold text-[#6B7280] sm:text-sm">
                          {row.label}
                        </div>
                        <div className="text-sm font-medium text-[#1F2937] sm:text-base">
                          {row.href ? (
                            <a href={row.href} className="hover:text-[#8A5A5A]">
                              {row.value}
                            </a>
                          ) : (
                            row.value
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-5">
                <div className="flex flex-col justify-between border border-[#8A5A5A] bg-[#1F2937] p-6 text-white sm:p-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Quote Inquiry
                    </p>
                    <p className="mt-3 text-xl font-bold sm:mt-4 sm:text-2xl">
                      051-326-8137
                    </p>
                    <p className="mt-4 text-sm leading-7 text-gray-300">
                      긴급 납기·규격 확인·견적 요청은 아래 견적문의 또는
                      전화·이메일로 연락 주시면 담당자가 신속히 응대합니다.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-col gap-3 sm:mt-8">
                    <QuoteInquiryButton fullWidth className="py-3.5" />
                    <a
                      href="mailto:wlsdnqofqm@daum.net"
                      className="inline-flex w-full items-center justify-center border border-gray-500 px-6 py-3.5 text-sm font-bold text-white"
                    >
                      이메일 문의
                    </a>
                  </div>
                </div>
                <div className="border border-[#D1D5DB] bg-white p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8A5A5A]">
                    견적 요청 시
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-7 text-[#6B7280]">
                    <li>· 품명 / 규격 (KS, JIS, ANSI, DIN 등)</li>
                    <li>· 재질 및 압력 등급</li>
                    <li>· 수량 및 희망 납기</li>
                    <li>· 현장명 또는 용도 (선택)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location */}
        <section id="location" className="bg-white">
          <div className={`mx-auto w-full max-w-7xl ${SECTION_PX} ${SECTION_PY}`}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                label="Location"
                title="오시는 길"
                description="부산광역시 사상구 새벽시장로 63번길 46"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=%EB%B6%80%EC%82%B0%EA%B4%91%EC%97%AD%EC%8B%9C%20%EC%82%AC%EC%83%81%EA%B5%AC%20%EC%83%88%EB%B2%BD%EC%8B%9C%EC%9E%A5%EB%A1%9C%2063%EB%B2%88%EA%B8%B8%2046"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-bold text-[#8A5A5A] hover:underline"
              >
                Google 지도 열기 →
              </a>
            </div>

            <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-8">
                <div className="aspect-[4/3] w-full border border-[#D1D5DB] bg-[#F8F8F8] sm:aspect-[16/10]">
                  <iframe
                    title="진우밸브상사 위치"
                    className="h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.google.com/maps?q=%EB%B6%80%EC%82%B0%EA%B4%91%EC%97%AD%EC%8B%9C%20%EC%82%AC%EC%83%81%EA%B5%AC%20%EC%83%88%EB%B2%BD%EC%8B%9C%EC%9E%A5%EB%A1%9C%2063%EB%B2%88%EA%B8%B8%2046&output=embed"
                  />
                </div>
              </div>
              <div className="lg:col-span-4">
                <div className="h-full border border-[#D1D5DB] bg-[#F8F8F8]">
                  <div className="border-b border-[#D1D5DB] bg-[#1F2937] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white sm:px-5">
                    방문 안내
                  </div>
                  <ul className="divide-y divide-[#E5E7EB] px-4 text-sm leading-7 text-[#6B7280] sm:px-5">
                    <li className="py-3.5">
                      현장 방문·자재 픽업은 사전 연락을 부탁드립니다.
                    </li>
                    <li className="py-3.5">
                      규격·수량을 미리 공유해 주시면 출고 준비가 빠릅니다.
                    </li>
                    <li className="py-3.5">
                      대량·긴급 물량은 납기 협의가 필요할 수 있습니다.
                    </li>
                  </ul>
                </div>
                <div className="mt-4 border border-[#D1D5DB] bg-white p-5">
                  <QuoteInquiryButton fullWidth />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-[#8A5A5A] bg-[#1F2937] text-gray-300">
        <div className={`mx-auto w-full max-w-7xl ${SECTION_PX} py-12 sm:py-14`}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <CompanyLogo variant="dark" />
              <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400">
                1997년 설립. 산업용 밸브 · 피팅 · 플랜지 · 조인트 전문 유통.
                부산을 거점으로 발전·조선·플랜트·건설·제조 현장에 제품을
                공급하고 있습니다.
              </p>
              <div className="mt-6">
                <QuoteInquiryButton />
              </div>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  바로가기
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {[
                    ["회사소개", "#company"],
                    ["제품분류", "#products"],
                    ["제조사", "#manufacturers"],
                    ["문의", "#contact"],
                    ["오시는길", "#location"],
                  ].map(([label, href]) => (
                    <li key={href}>
                      <a href={href} className="hover:text-white">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  연락처
                </h3>
                <address className="mt-4 space-y-2 text-sm not-italic leading-7 text-gray-400">
                  <p>부산광역시 사상구 새벽시장로 63번길 46</p>
                  <p>TEL 051-326-8137</p>
                  <p>FAX 051-326-8138</p>
                  <p>
                    <a
                      href="mailto:wlsdnqofqm@daum.net"
                      className="hover:text-white"
                    >
                      wlsdnqofqm@daum.net
                    </a>
                  </p>
                </address>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-gray-700 pt-6 text-xs text-gray-500">
            © {new Date().getFullYear()} Jinwoo Valve Trading Co. · 진우밸브상사.
            All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
