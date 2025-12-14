import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-balance mb-6 lg:mb-8">
            스타일과 품질이
            <br />
            만나는 곳
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            CLOSET은 현대적인 감각과 지속 가능한 가치를 담은
            <br className="hidden sm:block" />
            프리미엄 패션 브랜드입니다
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group flex items-center gap-2 text-sm font-medium hover:gap-4 transition-all">
              브랜드 스토리 보기
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group flex items-center gap-2 text-sm font-medium hover:gap-4 transition-all">
              컬렉션 둘러보기
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-16 lg:mt-24">
          <div className="relative aspect-[16/9] lg:aspect-[21/9] rounded-lg overflow-hidden bg-muted">
            <Image 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80" 
              alt="CLOSET 스토어" 
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
