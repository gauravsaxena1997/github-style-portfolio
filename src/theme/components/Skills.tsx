'use client';

import { Code2, Tag } from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <section id="skills" className={styles.skillsSection}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <Tag size={20} className={styles.headerIcon} />
          <div className={styles.headerText}>
            <h1 className={styles.title}>Skills & Technologies</h1>
            <p className={styles.subtitle}>Browse by category or explore featured topics</p>
          </div>
        </div>

        {/* Skill Categories - 2x2 Grid */}
        <div className={styles.categoriesGrid}>
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.category} className={styles.categoryCard}>
              <h3 className={styles.categoryTitle}>{category.label}</h3>
              <div className={styles.skillsGrid}>
                {category.skills.map((skill) => (
                  <div key={skill.name} className={styles.skillBadge}>
                    <Code2 size={24} className={styles.skillIcon} aria-hidden="true" />
                    <span className={styles.skillName}>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
