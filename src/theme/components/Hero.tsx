'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Tag as SkillTag,
  Mail,
  MessageSquare,
  MapPin,
  Briefcase,
  BookOpen,
  Calendar,
  Clock3,
  Tag,
  ArrowRight,
  Github,
  FileText,
  Rocket,
  Building2,
  Zap,
  Users,
} from 'lucide-react';
import { BLOG_POSTS, PROFILE } from '@/data';
import type { SectionId } from '@/data';
import styles from './Hero.module.css';

// Month labels for contribution map
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
const DAYS = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

// Static contribution map with "HELLO WORLD!" centered with random commits on both sides
const CONTRIBUTION_MAP: number[][] = [
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [2,0,1,0,3,0,3,0,3,3,3,0,3,0,0,0,3,0,0,0,3,3,3,0,0,3,0,0,0,3,0,3,3,3,0,3,3,0,0,3,0,0,0,3,3,0,0,3,0,1,0,2,0],
  [0,1,0,0,3,0,3,0,3,0,0,0,3,0,0,0,3,0,0,0,3,0,3,0,0,3,0,0,0,3,0,3,0,3,0,3,0,3,0,3,0,0,0,3,0,3,0,3,0,0,2,0,1],
  [1,0,2,0,3,3,3,0,3,3,0,0,3,0,0,0,3,0,0,0,3,0,3,0,0,3,0,3,0,3,0,3,0,3,0,3,3,0,0,3,0,0,0,3,0,3,0,3,0,2,0,0,0],
  [0,2,0,0,3,0,3,0,3,0,0,0,3,0,0,0,3,0,0,0,3,0,3,0,0,3,3,0,3,3,0,3,0,3,0,3,0,3,0,3,0,0,0,3,0,3,0,0,0,0,1,0,2],
  [0,1,1,0,3,0,3,0,3,3,3,0,3,3,3,0,3,3,3,0,3,3,3,0,0,3,0,0,0,3,0,3,3,3,0,3,0,3,0,3,3,3,0,3,3,0,0,3,0,1,0,0,3],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
];

const ANIMATED_CELLS: { col: number; row: number; delay: number }[] = [];
let delayIdx = 0;

for (let row = 0; row < 7; row++) {
  if (CONTRIBUTION_MAP[row][47] > 0) {
    ANIMATED_CELLS.push({ col: 47, row, delay: delayIdx * 150 });
    delayIdx++;
  }
}

const exclamationDelay = delayIdx * 150 + 500;
let commitIdx = 0;
for (let col = 49; col < 53; col++) {
  for (let row = 0; row < 7; row++) {
    if (CONTRIBUTION_MAP[row][col] > 0) {
      ANIMATED_CELLS.push({ col, row, delay: exclamationDelay + commitIdx * 400 });
      commitIdx++;
    }
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function BlogLayer() {
  if (BLOG_POSTS.length === 0) {
    return null;
  }

  const latestPost = BLOG_POSTS[0];
  const blogHref = latestPost.type === 'external' ? latestPost.externalUrl! : `/blog/${latestPost.slug}`;
  const latestTag = latestPost.tags[0] || 'Blog';

  return (
    <div className={styles.blogLayer}>
      <div className={styles.blogLayerHeader}>
        <BookOpen size={15} />
        <span>Blog</span>
      </div>

      <a
        href={blogHref}
        className={styles.blogLayerItem}
        target={latestPost.type === 'external' ? '_blank' : undefined}
        rel={latestPost.type === 'external' ? 'noopener noreferrer' : undefined}
      >
        <h3 className={styles.blogLayerTitle}>{latestPost.title}</h3>
        <div className={styles.blogLayerMeta}>
          <span className={styles.metaItemMini}>
            <Calendar size={12} />
            {formatDate(latestPost.publishedAt)}
          </span>
          {latestPost.readTime ? (
            <span className={styles.metaItemMini}>
              <Clock3 size={12} />
              {latestPost.readTime}
            </span>
          ) : null}
          <span className={styles.metaItemMini}>
            <Tag size={12} />
            {latestTag}
          </span>
        </div>
      </a>

      <Link href="/blog" className={styles.blogLayerFooter}>
        View all posts
        <ArrowRight size={12} />
      </Link>
    </div>
  );
}

function ContributionMap() {
  const [visibleCells, setVisibleCells] = useState<Set<string>>(new Set());

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    ANIMATED_CELLS.forEach(({ col, row, delay }) => {
      const timer = setTimeout(() => {
        setVisibleCells(prev => new Set(prev).add(`${col}-${row}`));
      }, 1000 + delay);
      timers.push(timer);
    });

    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  const isAnimatedCell = (col: number, row: number) => {
    return (col === 47 || col >= 49) && CONTRIBUTION_MAP[row][col] > 0;
  };

  const getCellLevel = (col: number, row: number) => {
    if (isAnimatedCell(col, row)) {
      return visibleCells.has(`${col}-${row}`) ? CONTRIBUTION_MAP[row][col] : 0;
    }
    return CONTRIBUTION_MAP[row][col];
  };

  return (
    <div className={styles.contributionWrapper}>
      <div className={styles.contributionMap}>
        <div className={styles.monthLabels}>
          <div className={styles.dayLabelSpacer}></div>
          {MONTHS.map((month, idx) => (
            <span key={idx} className={styles.monthLabel}>{month}</span>
          ))}
        </div>

        <div className={styles.gridWithDays}>
          <div className={styles.dayLabels}>
            {DAYS.map((day, idx) => (
              <span key={idx} className={styles.dayLabel}>{day}</span>
            ))}
          </div>

          <div className={styles.contributionGrid}>
            {Array.from({ length: 53 }).map((_, colIdx) => (
              <div key={colIdx} className={styles.contributionCol}>
                {CONTRIBUTION_MAP.map((_, rowIdx) => {
                  const level = getCellLevel(colIdx, rowIdx);
                  return (
                    <div
                      key={rowIdx}
                      className={`${styles.contributionCell} ${styles[`level${level}`]}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.contributionLegend}>
          <span className={styles.legendLabel}>Less</span>
          <div className={`${styles.contributionCell} ${styles.level0}`} />
          <div className={`${styles.contributionCell} ${styles.level1}`} />
          <div className={`${styles.contributionCell} ${styles.level2}`} />
          <div className={`${styles.contributionCell} ${styles.level3}`} />
          <span className={styles.legendLabel}>More</span>
        </div>
      </div>
    </div>
  );
}

function StatsRow() {
  const stats = PROFILE.stats;

  return (
    <div className={styles.statsRow}>
      {stats.map((stat, idx) => (
        <div key={idx} className={styles.statItem}>
          <span className={styles.statValue}>{stat.value}</span>
          <span className={styles.statLabel}>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

interface HeroProps {
  onNavigate?: (sectionId: SectionId) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const handleContactClick = (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('contact');
    }
  };

  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.profileLayout}>
          {/* Left Sidebar */}
          <div className={styles.sidebar}>
            <div className={styles.avatarWrapper}>
              <Image
                src={PROFILE.avatar}
                alt={PROFILE.name}
                className={styles.avatar}
                width={80}
                height={80}
                priority
                sizes="80px"
              />
              <div className={styles.statusBadge}>
                <span className={styles.statusDot}></span>
              </div>
            </div>

            <div className={styles.userInfo}>
              <h1 className={styles.displayName}>{PROFILE.name}</h1>
              <p className={styles.username}>@{PROFILE.handle}</p>
            </div>

            <p className={styles.bio}>{PROFILE.title}</p>

            <a href="#contact" className={styles.ctaButton} onClick={handleContactClick}>
              <MessageSquare size={16} />
              Let&apos;s Talk
            </a>

            <div className={styles.userMeta}>
              <div className={styles.metaItem}>
                <Briefcase size={16} />
                <span>Available for hire</span>
              </div>
              <div className={styles.metaItem}>
                <MapPin size={16} />
                <span>{PROFILE.location}</span>
              </div>
              <div className={styles.metaItem}>
                <SkillTag size={16} />
                <a href="/#skills">
                  Skills
                </a>
              </div>
              <div className={styles.metaItem}>
                <Github size={16} />
                <a href="/#projects">
                  Projects
                </a>
              </div>
              <div className={styles.metaItem}>
                <Mail size={16} />
                <a href={`mailto:${PROFILE.email}`}>Email</a>
              </div>
            </div>

            <BlogLayer />
          </div>

          {/* Right Content */}
          <div className={styles.mainContent}>
            {/* README Box */}
            <div className={styles.readmeBox}>
              <div className={styles.readmeHeader}>
                <FileText size={16} />
                <span>README.md</span>
              </div>
              <div className={styles.readmeContent}>
                <h2 className={styles.readmeTitle}>Hi there! 👋</h2>
                <p className={styles.readmeText}>
                  <Rocket size={16} className={styles.readmeIcon} />
                  {PROFILE.intro}
                </p>
                <p className={styles.readmeText}>
                  <Building2 size={16} className={styles.readmeIcon} />
                  {PROFILE.work}
                </p>
                <p className={styles.readmeHighlight}>
                  <Zap size={16} className={styles.readmeIcon} />
                  {PROFILE.approach}
                </p>
                <p className={styles.readmeText}>
                  <Users size={16} className={styles.readmeIcon} />
                  <em>Let&apos;s build something great together.</em>
                </p>
              </div>
            </div>

            {/* Stats Row */}
            <StatsRow />

            {/* Contribution Map */}
            <ContributionMap />
          </div>
        </div>
      </div>
    </section>
  );
}
