"use client";

import { profile } from "@/app/data/site";
import copy from "clipboard-copy";
import styled from "styled-components";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { Toast } from "@/app/components/Toast";
import { BaseLayout } from "@/app/components/BaseLayout";
import { PageHeader } from "@/app/components/PageHeader";
import { SectionHeader } from "@/app/components/SectionHeader";

// Configured via environment variables (see .env.example)
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const form = useRef();
  const timeoutRef = useRef(null);
  const [toast, setToast] = useState({ visible: false, message: "" });
  const [isSending, setIsSending] = useState(false);

  const pageData = {
    heading: "Contact",
    description: "Get in touch for collaborations",
  };

  const showToastMethod = (message) => {
    setToast({ visible: true, message });
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setToast({ visible: false, message: "" });
    }, 3000);
  };

  const handleOpenDialer = () => {
    const telUrl = `tel:${profile.phone}`;
    window.location.href = telUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await copy(profile.email);
      showToastMethod("Email copied to clipboard");
    } catch {
      showToastMethod("Couldn't copy the email address");
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (isSending) return;
    const isValid = form.current.reportValidity();
    if (isValid) {
      const nameInput = form.current.elements.from_name;
      const emailInput = form.current.elements.from_email;
      const messageInput = form.current.elements.message;
      if (!nameInput.value.trim()) {
        showToastMethod("Please enter your name");
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value)) {
        showToastMethod("Please enter a valid email address");
        return;
      }
      if (messageInput.value.trim().length <= 20) {
        showToastMethod("Message should be more than 20 characters");
        return;
      }
      if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
        console.error(
          "EmailJS is not configured. Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.",
        );
        showToastMethod("Oops something went wrong");
        return;
      }
      setIsSending(true);
      emailjs
        .sendForm(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          form.current,
          EMAILJS_PUBLIC_KEY,
        )
        .then(
          () => {
            showToastMethod("Your message has been sent");
            e.target.reset();
          },
          () => {
            showToastMethod("Oops something went wrong, please try again");
          },
        )
        .finally(() => setIsSending(false));
    } else {
      showToastMethod("Please fill out all required fields correctly");
    }
  };

  return (
    <BaseLayout>
      <ToastWrapper $showToast={toast.visible}>
        <Toast message={toast.message} />
      </ToastWrapper>
      <PageHeader pageData={pageData} />
      <EmailNumberWrapper>
        <NumberWrapper>
          <Title>{profile.phoneDisplay}</Title>
          <SubTitle>Phone</SubTitle>
        </NumberWrapper>
        <EmailWrapper>
          <Title>{profile.email}</Title>
          <SubTitle>Email</SubTitle>
        </EmailWrapper>
      </EmailNumberWrapper>
      <ButtonsWrapper>
        <PrimaryBtn onClick={handleOpenDialer} data-aos="zoom-in-up">
          Call me
        </PrimaryBtn>
        <SecondaryBtn onClick={handleCopyEmail} data-aos="zoom-in-up">
          <i className="bi bi-copy"></i> Copy email
        </SecondaryBtn>
      </ButtonsWrapper>
      <MessageWrapper>
        <SectionHeader sectionHeading="Send a message" />
        <FormWrapper
          ref={form}
          onSubmit={handleSendMessage}
          data-aos="zoom-in-up"
        >
          <NameEmailWrapper>
            <TextBox type="text" placeholder="Name" name="from_name" required />
            <TextBox
              type="email"
              placeholder="Email"
              name="from_email"
              required
            />
          </NameEmailWrapper>
          <TextArea type="text" placeholder="Message" name="message" required />
          <SendBtn type="submit" disabled={isSending} aria-busy={isSending}>
            {isSending ? "Sending..." : "Send Message"}
          </SendBtn>
        </FormWrapper>
      </MessageWrapper>
      <SectionHeader sectionHeading="View on Map" />
      <GoogleMaps
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24866.562752799404!2d72.98647896047301!3d19.126320510200138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c0ae08fd4fcb%3A0xeb29360c730e957f!2sGhansoli%2C%20Navi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1707053510196!5m2!1sen!2sin"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        data-aos="zoom-in-up"
      ></GoogleMaps>
    </BaseLayout>
  );
}

const ToastWrapper = styled.div`
  position: fixed;
  top: ${(props) => (props.$showToast ? "7%" : "-20%")};
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
  transition: all 0.5s ease-in-out;
`;

const EmailNumberWrapper = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 30px 0px;
  transition: all 0.5s ease-in-out;
`;

const EmailWrapper = styled.div`
  width: 100%;
  transition: all 0.5s ease-in-out;
`;

const NumberWrapper = styled.div`
  width: 100%;
  transition: all 0.5s ease-in-out;
`;

const Title = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.colors.textPrimary};
  transition: all 0.5s ease-in-out;
`;

const SubTitle = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: all 0.5s ease-in-out;
`;

const ButtonsWrapper = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.5s ease-in-out;
`;

const PrimaryBtn = styled.button`
  width: 150px;
  height: 40px;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  color: ${({ theme }) => theme.palette.white};
  background-color: ${({ theme }) => theme.colors.buttonPrimary};
  transition: all 0.5s ease-in-out;

  &:hover {
    transition: background-color 0.5s ease-in-out !important;
    background-color: ${({ theme }) => theme.colors.buttonPrimaryHover};
  }
`;

const SecondaryBtn = styled.button`
  width: 150px;
  height: 40px;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border-radius: 10px;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: transparent;
  border: 1.5px solid ${({ theme }) => theme.colors.border} !important;
  transition: all 0.5s ease-in-out;

  &:hover {
    transition: border 0.5s ease-in-out !important;
    border: 1.5px solid ${({ theme }) => theme.colors.textSecondary} !important;
  }
`;

const MessageWrapper = styled.div`
  margin: 50px 0px;
  transition: all 0.5s ease-in-out;
`;

const FormWrapper = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: all 0.5s ease-in-out;
`;

const NameEmailWrapper = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.5s ease-in-out;

  @media (max-width: 426px) {
    flex-direction: column;
  }
`;

const TextBox = styled.input`
  width: 100%;
  height: 50px;
  font-size: 16px;
  padding: 10px;
  border-radius: 10px;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.surfaceTranslucent};
  transition: all 0.5s ease-in-out;
`;

const TextArea = styled.textarea`
  width: 100%;
  height: 100px;
  font-size: 16px;
  padding: 10px;
  border-radius: 10px;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.surfaceTranslucent};
  transition: all 0.5s ease-in-out;
`;

const SendBtn = styled.button`
  width: 100%;
  height: 50px;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  border-radius: 10px;
  color: ${({ theme }) => theme.palette.white};
  background-color: ${({ theme }) => theme.colors.accent};
  transition: all 0.5s ease-in-out;

  &:hover {
    background-color: ${({ theme }) => theme.colors.accentTranslucent};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const GoogleMaps = styled.iframe`
  width: 100%;
  height: 350px;
  border-radius: 10px;
`;
