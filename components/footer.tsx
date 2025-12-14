export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-2xl font-bold mb-4">CLOSET</div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              지속 가능한 패션을 통해 더 나은 미래를 만들어갑니다. 스타일과 책임감이 공존하는 브랜드.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-medium mb-4">회사</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  브랜드 소개
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  지속가능성
                </a>
              </li>
              <li>
                <a href="/careers" className="hover:text-foreground transition-colors">
                  채용
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  매장 안내
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-medium mb-4">고객지원</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  문의하기
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  배송 정보
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  반품 정책
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2025 CLOSET. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              개인정보처리방침
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              이용약관
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              쿠키 설정
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
