export function Values() {
  const values = [
    {
      number: "01",
      title: "지속 가능성",
      description: "환경을 생각하는 소재 선택과 윤리적 생산 과정을 통해 지속 가능한 패션을 만들어갑니다.",
    },
    {
      number: "02",
      title: "장인 정신",
      description: "모든 제품은 숙련된 장인의 손길을 거쳐 탄생합니다. 디테일에 대한 집착이 품질을 만듭니다.",
    },
    {
      number: "03",
      title: "시대를 초월한 디자인",
      description: "유행을 따르기보다 오래도록 사랑받을 수 있는 클래식하고 세련된 디자인을 추구합니다.",
    },
  ]

  return (
    <section id="values" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-12 lg:mb-16">우리의 핵심 가치</h2>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {values.map((value) => (
              <div key={value.number} className="space-y-4">
                <div className="text-5xl lg:text-6xl font-light text-muted-foreground/40">{value.number}</div>
                <h3 className="text-xl lg:text-2xl font-medium">{value.title}</h3>
                <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
