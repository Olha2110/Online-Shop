/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import InstaIcon from "../../assets/img/insta_icon.svg";
import WhatsappIcon from "../../assets/img/whatsapp_icon.svg";

const footerContainer = css`
  padding: 0 40px 80px 40px;
  margin: auto;
`;

const title = css`
  font-size: 64px;
  font-weight: bold;
  margin-bottom: 40px;
`;

const footerGrid = css`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
`;

const cardStyle = css`
  background: #f1f3f4;
  padding: 20px;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 500;
  min-height: 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const titleStyle = css`
  font-size: 20px;
  color: #8b8b8b;
  margin-bottom: 16px;
`;

const phoneStyle = css`
  font-size: 40px;
  font-weight: bold;
`;

const socialIcons = css`
  display: flex;
  gap: 15px;
`;

const socialLink = css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.1);
  }
`;

const mapContainer = css`
  grid-column: span 2;
  border-radius: 12px;
  overflow: hidden;
`;

const Footer = () => {
  return (
    <div css={footerContainer}>
      <h2 css={title}>Contacts</h2>
      <div css={footerGrid}>
        <div css={cardStyle}>
          <p css={titleStyle}>Phone</p>
          <p css={phoneStyle}>+49 30 915-88492</p>
        </div>
        <div css={cardStyle}>
          <p css={titleStyle}>Socials</p>
          <div css={socialIcons}>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              css={socialLink}
            >
              <img src={InstaIcon} alt="Instagram" width="38" height="38" />
            </a>
            <a
              href="https://www.whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              css={socialLink}
            >
              <img src={WhatsappIcon} alt="WhatsApp" width="38" height="38" />
            </a>
          </div>
        </div>
        <div css={cardStyle}>
          <p css={titleStyle}>Address</p>
          <p css={phoneStyle}>Wallstraße 9-13, 10179 Berlin, Deutschland</p>
        </div>
        <div css={cardStyle}>
          <p css={titleStyle}>Working Hours</p>
          <p css={phoneStyle}>24 hours a day</p>
        </div>
        <div css={mapContainer}>
          <iframe
            title="Berlin Map"
            width="100%"
            height="400px"
            style={{ border: 0, borderRadius: "12px" }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d96971.14674872687!2d13.312073128322433!3d52.50692931346616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a851e3d7386f4b%3A0x29f63a058689aa0!2z0JHQsNC80L7QvdC-!5e0!3m2!1sru!2sde!4v1710690580574"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Footer;
