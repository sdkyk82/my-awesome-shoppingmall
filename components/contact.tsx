import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-5xl font-light tracking-tight mb-6 text-balance">
              함께 만들어가는
              <br />
              지속 가능한 패션
            </h2>
            <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              CLOSET의 여정에 동참하고 싶으신가요?
              <br className="hidden sm:block" />
              파트너십, 협업, 문의사항이 있으시다면 언제든 연락주세요
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto">
              문의하기
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              카탈로그 다운로드
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
