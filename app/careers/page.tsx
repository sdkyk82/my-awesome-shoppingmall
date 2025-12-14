import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CareersPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-24 lg:pt-32 pb-20 lg:pb-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link href="/">
              <Button variant="ghost" size="sm" className="mb-8">
                <ArrowLeft className="w-4 h-4 mr-2" />
                홈으로 돌아가기
              </Button>
            </Link>

            {/* Header */}
            <div className="mb-12 lg:mb-16">
              <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-6">
                채용 정보
              </h1>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                CLOSET과 함께 성장할 인재를 찾고 있습니다.
                <br />
                지속 가능한 패션의 미래를 만들어갈 동료를 기다립니다.
              </p>
            </div>

            {/* Job Posting - MD (마케팅 디렉터) */}
            <div className="bg-card border border-border rounded-lg p-8 lg:p-12 mb-8">
              <div className="mb-8">
                <div className="inline-block bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full mb-4">
                  정규직
                </div>
                <h2 className="text-2xl lg:text-3xl font-medium mb-4">
                  마케팅 디렉터 (Marketing Director)
                </h2>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span>📍 서울, 대한민국</span>
                  <span>💰 협의</span>
                  <span>⏰ 상시 채용</span>
                </div>
              </div>

              <div className="prose prose-sm lg:prose-base max-w-none">
                {/* 직무 소개 */}
                <section className="mb-8">
                  <h3 className="text-lg font-medium mb-4">직무 소개</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    CLOSET의 브랜드 마케팅 전략을 수립하고 실행하는 핵심 역할을 담당합니다. 
                    지속 가능한 패션 브랜드로서의 가치를 소비자에게 전달하고, 
                    브랜드 인지도 제고 및 매출 성장을 위한 통합 마케팅 캠페인을 기획·실행합니다.
                  </p>
                </section>

                {/* 주요 업무 */}
                <section className="mb-8">
                  <h3 className="text-lg font-medium mb-4">주요 업무</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>브랜드 마케팅 전략 수립 및 연간 마케팅 플랜 기획</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>디지털 마케팅 채널 관리 (SNS, 블로그, 이메일, 광고 등)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>브랜드 콘텐츠 기획 및 제작 디렉션</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>PR 및 미디어 관계 관리</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>이벤트 및 협업 프로젝트 기획·운영</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>마케팅 성과 분석 및 리포트 작성</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>마케팅 예산 관리 및 ROI 최적화</span>
                    </li>
                  </ul>
                </section>

                {/* 자격 요건 */}
                <section className="mb-8">
                  <h3 className="text-lg font-medium mb-4">자격 요건</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-base font-medium mb-2 text-foreground">필수 요건</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>패션/럭셔리/라이프스타일 브랜드 마케팅 경력 7년 이상</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>디지털 마케팅 및 SNS 마케팅 전문성</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>브랜드 전략 수립 및 실행 경험</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>팀 리더십 및 크로스 펑셔널 협업 경험</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>데이터 기반 의사결정 및 성과 분석 능력</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>지속 가능성 및 ESG에 대한 이해와 관심</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>원활한 영어 커뮤니케이션 능력</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-base font-medium mb-2 text-foreground">우대 사항</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>지속 가능한 패션 브랜드 마케팅 경험</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>글로벌 브랜드 마케팅 경험</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>인플루언서 마케팅 및 콘텐츠 마케팅 전문성</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>CRM 및 데이터 분석 도구 활용 경험 (Google Analytics, HubSpot 등)</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>창의적이고 트렌드에 민감한 감각</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* 근무 조건 */}
                <section className="mb-8">
                  <h3 className="text-lg font-medium mb-4">근무 조건</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>근무 형태: 정규직 (수습 3개월)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>근무 시간: 주 5일 (월~금, 09:00~18:00)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>근무 장소: 서울시 강남구 (재택 근무 병행 가능)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>급여: 협의 (경력에 따라 결정)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>복리후생: 4대 보험, 퇴직금, 연차, 교육 지원, 건강검진 등</span>
                    </li>
                  </ul>
                </section>

                {/* 지원 방법 */}
                <section className="mb-8">
                  <h3 className="text-lg font-medium mb-4">지원 방법</h3>
                  <div className="bg-muted/50 rounded-lg p-6 space-y-3 text-muted-foreground">
                    <p>
                      <strong className="text-foreground">이메일:</strong> careers@closet.co.kr
                    </p>
                    <p>
                      <strong className="text-foreground">제목:</strong> [마케팅 디렉터 지원] 이름
                    </p>
                    <p>
                      <strong className="text-foreground">제출 서류:</strong>
                    </p>
                    <ul className="ml-4 space-y-1">
                      <li>• 이력서 (경력기술서 포함)</li>
                      <li>• 자기소개서</li>
                      <li>• 포트폴리오 (마케팅 캠페인 및 성과 중심)</li>
                    </ul>
                  </div>
                </section>

                {/* 문의 */}
                <section>
                  <p className="text-sm text-muted-foreground">
                    채용 관련 문의사항은 위 이메일로 연락 부탁드립니다.
                    <br />
                    지원자 개인정보는 채용 목적 외에 사용되지 않으며, 서류 전형 결과는 이메일로 개별 안내드립니다.
                  </p>
                </section>
              </div>
            </div>

            {/* Additional Info */}
            <div className="text-center text-sm text-muted-foreground">
              <p>
                다른 포지션에 관심이 있으신가요?{" "}
                <a href="#contact" className="text-foreground hover:underline underline-offset-4">
                  일반 문의
                </a>
                로 자유롭게 지원해주세요.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}

