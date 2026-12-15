"use client";

import { aboutPage } from "@/app/data/pages";
import { profile } from "@/app/data/site";
import { interests, languages, skillCategories } from "@/app/data/skills";
import Image from "next/image";
import styled from "styled-components";
import { useEffect, useState } from "react";
import { BaseLayout } from "@/app/components/BaseLayout";
import { SkillItem } from "@/app/components/SkillItem";
import { SectionHeader } from "@/app/components/SectionHeader";

const [firstParagraph, ...otherParagraphs] = aboutPage.story;

export default function About() {
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0,
  );

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <BaseLayout>
      <IntroWrapper>
        <DetailsWrapper>
          <MyName data-aos="fade-right">{profile.name}</MyName>
          <MyDesc data-aos="fade-right" data-aos-delay="100">
            {profile.role}
          </MyDesc>
          <MyStory>{firstParagraph}</MyStory>
        </DetailsWrapper>
        <PicWrapper data-aos="fade-right" data-aos-delay="300">
          <Image
            className="rounded-3"
            src={profile.photo}
            alt={profile.name}
            width={150}
            height={150}
          />
        </PicWrapper>
      </IntroWrapper>
      {otherParagraphs.map((paragraph, index) => (
        <MyStory key={index}>{paragraph}</MyStory>
      ))}

      <SkillsSection id="skills">
        <SectionHeader sectionHeading={aboutPage.skillsHeading} />
        {skillCategories.map(({ title, skills }) => (
          <Category key={title}>
            <CategoryTitle>{title}</CategoryTitle>
            <SkillsWrapper>
              {skills.map((skill, index) => (
                <SkillItem key={index} skill={skill} index={index} />
              ))}
            </SkillsWrapper>
          </Category>
        ))}
      </SkillsSection>
      <InterestsSection>
        <SectionHeader sectionHeading={aboutPage.interestsHeading} />
        <InterestsWrapper>
          {interests.map((interest, index) => (
            <Interest
              key={index}
              className={interest.className}
              data-aos={screenWidth > 600 ? "fade-right" : "fade-up"}
              data-aos-delay={`${(index + 1) * 100}`}
            >
              {interest.text}
            </Interest>
          ))}
        </InterestsWrapper>
      </InterestsSection>
      <LanguagesSection>
        <SectionHeader sectionHeading={aboutPage.languagesHeading} />
        <LanguagesWrapper>
          {languages.map((language, index) => (
            <Language
              key={index}
              className={language.className}
              data-aos={screenWidth > 600 ? "fade-right" : "fade-up"}
              data-aos-delay={`${(index + 1) * 100}`}
            >
              {language.text}
            </Language>
          ))}
        </LanguagesWrapper>
      </LanguagesSection>
    </BaseLayout>
  );
}

const IntroWrapper = styled.div`
  display: flex;
  gap: 20px;
  transition: all 0.5s ease-in-out;

  @media (max-width: 426px) {
    flex-direction: column-reverse;
  }
`;

const DetailsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all 0.5s ease-in-out;
`;

const MyName = styled.h1`
  line-height: 40px;
  color: ${({ theme }) => theme.colors.textPrimary};
  transition: all 0.5s ease-in-out;
`;

const MyDesc = styled.h1`
  line-height: 40px;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: all 0.5s ease-in-out;
`;

const MyStory = styled.p`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 1px;
  margin-top: 10px !important;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: all 0.5s ease-in-out;
`;

const PicWrapper = styled.div`
  transition: all 0.5s ease-in-out;
`;

const SkillsSection = styled.div`
  margin: 50px 0;
  transition: all 0.5s ease-in-out;
`;

const Category = styled.div``;

const CategoryTitle = styled.h6`
  font-weight: 400;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin: 15px 0 10px !important;
  transition: all 0.5s ease-in-out;
`;

const SkillsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  transition: all 0.5s ease-in-out;
`;

const InterestsSection = styled.div`
  margin: 50px 0;
  transition: all 0.5s ease-in-out;
`;

const InterestsWrapper = styled.div`
  width: 465px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  transition: all 0.5s ease-in-out;

  @media (max-width: 426px) {
    width: 100%;
  }
`;

const Interest = styled.div`
  width: 150px;
  padding: 20px;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.surfaceTranslucent};
  transition: all 0.5s ease-in-out;

  &.first {
    border-top-left-radius: 10px;
  }

  &.third {
    border-top-right-radius: 10px;
  }

  &.fourth {
    border-bottom-left-radius: 10px;
  }

  &.last {
    border-bottom-right-radius: 10px;
  }

  @media (max-width: 426px) {
    flex: 1;
  }
`;

const LanguagesSection = styled.div`
  margin: 50px 0;
  transition: all 0.5s ease-in-out;
`;

const LanguagesWrapper = styled.div`
  width: 465px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  transition: all 0.5s ease-in-out;

  @media (max-width: 426px) {
    width: 100%;
  }
`;

const Language = styled.div`
  width: 150px;
  padding: 20px;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.surfaceTranslucent};
  transition: all 0.5s ease-in-out;

  &.first {
    border-top-left-radius: 10px;
    border-bottom-left-radius: 10px;
  }

  &.last {
    border-top-right-radius: 10px;
    border-bottom-right-radius: 10px;
  }

  @media (max-width: 426px) {
    flex: 1;
  }
`;
