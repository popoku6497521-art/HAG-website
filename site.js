const menuButton = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.site-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isExpanded));
    navigation.classList.toggle('is-open', !isExpanded);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
  });
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const inquiryType = document.querySelector('#inquiry-type');
const requestedTopic = new URLSearchParams(window.location.search).get('topic');

if (inquiryType && requestedTopic && [...inquiryType.options].some((option) => option.value === requestedTopic)) {
  inquiryType.value = requestedTopic;
}

const donationLink = document.querySelector('[data-donation-link]');
const donationState = document.querySelector('[data-donation-state]');
const configuredDonationUrl = window.siteConfig?.donationUrl;

if (donationLink && donationState && configuredDonationUrl) {
  try {
    const safeDonationUrl = new URL(configuredDonationUrl);
    if (safeDonationUrl.protocol === 'https:') {
      donationLink.href = safeDonationUrl.href;
      donationLink.hidden = false;
      donationState.hidden = true;
    }
  } catch {
    // Keep the support inquiry visible if the configured URL is invalid.
  }
}

const updatesList = document.querySelector('#updates-list');

if (updatesList) {
  const updates = Array.isArray(window.siteUpdates) ? window.siteUpdates : [];
  const searchInput = document.querySelector('#updates-search');
  const count = document.querySelector('#updates-count');
  const emptyState = document.querySelector('#updates-empty');
  const noMatch = document.querySelector('#updates-no-match');
  const filterButtons = [...document.querySelectorAll('[data-update-filter]')];
  let selectedCategory = 'all';

  const renderUpdates = () => {
    const query = (searchInput?.value || '').trim().toLocaleLowerCase();
    const visibleUpdates = updates.filter((item) => {
      const categoryMatches = selectedCategory === 'all' || item.category === selectedCategory;
      const searchableText = `${item.title || ''} ${item.summary || ''} ${item.category || ''}`.toLocaleLowerCase();
      return categoryMatches && searchableText.includes(query);
    });

    updatesList.replaceChildren();
    visibleUpdates.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'update-card';
      const idSource = item.id || `${item.date || ''}-${item.title || 'update'}`;
      card.id = `update-${idSource.toLocaleLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

      const category = document.createElement('p');
      category.className = 'eyebrow';
      category.textContent = item.categoryLabel || item.category || 'Update';
      card.append(category);

      if (item.date) {
        const date = document.createElement('time');
        date.className = 'update-date';
        date.dateTime = item.date;
        const parsedDate = new Date(`${item.date}T12:00:00`);
        date.textContent = Number.isNaN(parsedDate.getTime()) ? item.date : new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(parsedDate);
        card.append(date);
      }

      const title = document.createElement('h2');
      title.textContent = item.title || 'Untitled update';
      card.append(title);

      const summary = document.createElement('p');
      summary.textContent = item.summary || '';
      card.append(summary);

      if (item.url && item.linkLabel) {
        try {
          const safeUrl = new URL(item.url, window.location.href);
          if (safeUrl.protocol === 'http:' || safeUrl.protocol === 'https:') {
            const link = document.createElement('a');
            link.href = safeUrl.href;
            link.className = 'text-link';
            link.textContent = `${item.linkLabel} →`;
            if (safeUrl.origin !== window.location.origin) {
              link.target = '_blank';
              link.rel = 'noopener noreferrer';
            }
            card.append(link);
          }
        } catch {
          // Ignore invalid links rather than rendering an unsafe destination.
        }
      }

      const shareButton = document.createElement('button');
      shareButton.type = 'button';
      shareButton.className = 'share-update';
      shareButton.textContent = 'Share update';
      shareButton.addEventListener('click', async () => {
        const shareUrl = new URL(window.location.href);
        shareUrl.hash = card.id;
        try {
          if (navigator.share) {
            await navigator.share({ title: item.title || 'Update', url: shareUrl.href });
            document.querySelector('#share-status').textContent = 'Share options opened.';
          } else if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(shareUrl.href);
            document.querySelector('#share-status').textContent = 'Update link copied.';
          } else {
            document.querySelector('#share-status').textContent = `Copy this link to share: ${shareUrl.href}`;
          }
        } catch (error) {
          if (error.name !== 'AbortError') document.querySelector('#share-status').textContent = 'The update link could not be shared from this browser.';
        }
      });
      card.append(shareButton);

      updatesList.append(card);
    });

    const hasUpdates = updates.length > 0;
    emptyState.hidden = hasUpdates;
    noMatch.hidden = !hasUpdates || visibleUpdates.length > 0;
    count.textContent = hasUpdates ? `${visibleUpdates.length} update${visibleUpdates.length === 1 ? '' : 's'}` : '';
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      selectedCategory = button.dataset.updateFilter;
      filterButtons.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
      renderUpdates();
    });
  });

  searchInput?.addEventListener('input', renderUpdates);
  renderUpdates();
}
