import Flex from '../Flex/Flex';
import Section from '../Section/Section';
import ExtraLinks from './ExtraLinks/ExtraLinks';
import styles from './Footer.module.scss';
import Newsletter from './Newsletter/Newsletter';
import Socials from './Socials/Socials';
import Whatsapp from '../../../assets/icons/Whatsapp';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <Section>
        <Flex className={styles.innerWrap}>
          <ExtraLinks />
          <Newsletter />
        </Flex>
        <Socials />
       <a
        href="https://wa.me/+919650250809"       
          className={styles.whatsapp_float}
        target="_blank"
        rel="noopener noreferrer"
      >
     <Whatsapp />

      </a>
      </Section>
       
    </footer>
  );
};

export default Footer;
