import { useState } from 'react';
import { Banner } from '../../components/ui/Banner';
import { BannerImage } from '../../components/ui/BannerImage';
import { Bottom } from '../../components/ui/Bottom';
import type { TabBarItemConfig } from '../../components/ui/Bottom/TabBar';
import { Card } from '../../components/ui/Card';
import { Category, CategoryItem } from '../../components/ui/Category';
import { Image } from '../../components/ui/Image';
import { Searchbar } from '../../components/ui/Searchbar';
import { StatusBar } from '../../components/ui/StatusBar';
import { Thumbnail } from '../../components/ui/Thumbnail';
import { TopNav } from '../../components/ui/TopNav';
import styles from './TestPage.module.css';

/**
 * Figma: https://www.figma.com/design/bxaV7UDxVGsdIG9ex3PSgg/...?node-id=19-4637
 * /test 경로 페이지 — 기존 컴포넌트 재사용, Figma 디자인 충실 재현.
 */

const TAB_ITEMS: TabBarItemConfig[] = [
  { id: 'home', icon: 'home', label: '홈' },
  { id: 'benefit', icon: 'benefit', label: '혜택', hasNotification: true },
  { id: 'invest', icon: 'invest', label: '투자' },
  { id: 'all', icon: 'hamburger', label: '전체' },
];

const SAVINGS_IMG_SRC = '/images/home/thumbnail-savings.png';
const AVATAR_SRC = '/images/home/thumbnail-avatar.png';
const PHOTO_SRC = '/images/home/thumbnail-photo.png';

export function TestPage() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [bannerIndex] = useState<number>(0);

  return (
    <div className={styles.page}>
      {/* 1. StatusBar */}
      <div className={styles.statusBarSlot}>
        <StatusBar time="9:41" />

        {/* 2. TopNav */}
        <TopNav title="라이언" hasNotification />
      </div>

      {/* 3. Searchbar */}
      <div className={styles.searchbarRow}>
        <Searchbar label="AI에게 검색해 보세요" />
      </div>

      {/* 4. Banner (프로모션 배너 카드, 슬라이더 dot 포함) */}
      <section className={styles.bannerSection} aria-label="프로모션 배너">
        <Banner
          caption="종소세 신고하기 기간이에요!"
          title="종소세 신고부터 계산까지 한번에"
          currentIndex={bannerIndex}
          total={3}
          illustration={<BannerImage />}
        />
      </section>

      {/* 5. Category */}
      <nav className={styles.categorySection} aria-label="빠른 메뉴">
        <Category>
          <CategoryItem icon="id-card" label="내 신용점수" />
          <CategoryItem label="대출 한도" />
          <CategoryItem label="공과금" />
        </Category>
      </nav>

      {/* 6. Card/lg — 메인 통장 카드 */}
      <section className={styles.cardSection} aria-label="내 통장">
        <Card
          variant="lg"
          title="지출 통장"
          amount="1,500,211원"
          thumbnail={<Thumbnail variant="avatar" src={AVATAR_SRC} alt="지출 통장" size={32} />}
          actions={[{ label: '카드신청' }, { label: '이체' }]}
          bottomRows={[
            { label: '세이프박스', value: '130,437원' },
            {
              label: '저금통',
              value: <Image src={SAVINGS_IMG_SRC} alt="저금통 캐릭터" size={32} />,
            },
          ]}
        />

        {/* 7. Card/sm × 2 — 배경색만 다름 */}
        <Card
          className={styles.cardSmYellowLight}
          variant="sm"
          title="비상금 통장"
          amount="320,000원"
          showTitleStar={false}
          thumbnail={<Thumbnail variant="photo" src={PHOTO_SRC} alt="비상금 통장" size={32} />}
        />

        <Card
          className={styles.cardSmPositive}
          variant="sm"
          title="모임 통장"
          amount="80,500원"
          showTitleStar={false}
          thumbnail={<Thumbnail variant="photo" src={PHOTO_SRC} alt="모임 통장" size={32} />}
        />
      </section>

      {/* 8. BottomNav — 하단 고정 */}
      <div className={styles.bottomDock}>
        <Bottom items={TAB_ITEMS} activeId={activeTab} onChange={setActiveTab} fabState="default" />
      </div>
    </div>
  );
}
