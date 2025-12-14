import Image from "next/image"

export function Philosophy() {
  const items = [
    {
      title: "지속 가능한 소재",
      description: "유기농 면, 재생 섬유 등 친환경 소재만을 사용합니다",
      image: "https://images.unsplash.com/photo-1586295166350-26eebc32b9e7?w=800&q=80",
    },
    {
      title: "장인의 손길",
      description: "모든 제품은 숙련된 장인의 정성으로 제작됩니다",
      image: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80",
    },
    {
      title: "완벽한 핏",
      description: "다양한 체형을 고려한 패턴으로 최적의 착용감을 제공합니다",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
    },
  ]

  return (
    <section id="philosophy" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 lg:mb-20">
            <h2 className="text-3xl lg:text-5xl font-light tracking-tight mb-6">품질에 대한 집착</h2>
            <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              완벽을 향한 여정은 끝이 없습니다
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {items.map((item, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
                </div>
                <h3 className="text-lg lg:text-xl font-medium mb-2">{item.title}</h3>
                <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
