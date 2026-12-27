// The ways to give, as https://islam.museum/en/support/ listed them on 27 December 2026. They belong to islam.museum, the
// parent of the family. An address is copied character by character; none is made up here.
export type Give = { name: string; href: string; /** Said only where the list of islam.museum says it. */ when?: 'monthly' | 'either' };
export const GIVE: readonly Give[] = [
  { name: 'PayPal', href: 'https://www.paypal.com/donate/?business=KHXBWQAVZK3VE&no_recurring=0&item_name=Support+islam.museum%21+An+ad-free%2C+open-source+archive+mapping+14+centuries+of+Islamic+history%2C+figures%2C+and+heritage.&currency_code=CAD' },
  { name: 'GoFundMe', href: 'https://www.gofundme.com/f/help-keep-islammuseum-free-for-everyone' },
  { name: 'LaunchGood', href: 'https://www.launchgood.com/v4/campaign/build_the_worlds_first_open_digital_museum_of_islam_islammuseum' },
  { name: 'Buy Me a Coffee', href: 'https://buymeacoffee.com/islammuseum' },
  { name: 'Patreon', href: 'https://www.patreon.com/14118699/join', when: 'monthly' },
  { name: 'GitHub Sponsors', href: 'https://github.com/sponsors/amado2k5', when: 'either' },
  { name: 'Raisely', href: 'https://build-islam-museum.raiselysite.com/', when: 'either' },
];
