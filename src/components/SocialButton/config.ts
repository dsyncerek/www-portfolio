import FacebookIcon from './assets/facebook.svg';
import EmailIcon from './assets/email.svg';
import LinkedInIcon from './assets/linkedin.svg';
import GitHubIcon from './assets/github.svg';
import InstagramIcon from './assets/instagram.svg';

export function getIcon(type: string) {
  switch (type) {
    case 'facebook':
      return FacebookIcon;
    case 'mail':
      return EmailIcon;
    case 'linkedin':
      return LinkedInIcon;
    case 'github':
      return GitHubIcon;
    case 'instagram':
      return InstagramIcon;
    default:
      throw new Error(`Unknown social button type: ${type}`);
  }
}

export function getColor(type: string) {
  switch (type) {
    case 'facebook':
      return '#3b5999';
    case 'mail':
      return '#0072c6';
    case 'linkedin':
      return '#0077b5';
    case 'github':
      return '#6e5494';
    case 'instagram':
      return '#405de6';
  }
}
