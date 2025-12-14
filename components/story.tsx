import Image from "next/image"

export function Story() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-muted order-2 lg:order-1">
              <Image 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80" 
                alt="CLOSET 디자인 과정" 
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="space-y-6 order-1 lg:order-2">
              <h2 className="text-3xl lg:text-5xl font-light tracking-tight text-balance">
                혁신과 전통의 조화로
                <br />
                새로운 가치를 창조합니다
              </h2>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                CLOSET은 2020년 지속 가능한 패션에 대한 열정으로 시작되었습니다. 우리는 품질과 스타일을 타협하지
                않으면서도 환경과 사회에 긍정적인 영향을 미치는 옷을 만들고자 합니다.
              </p>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                엄선된 천연 소재와 혁신적인 기술을 결합하여 현대인의 라이프스타일에 완벽하게 어울리는 의류를 제공합니다.
              </p>
              <button className="inline-flex items-center text-sm font-medium hover:underline underline-offset-4 mt-4">
                자세히 알아보기 →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
