(() => {
  // =========================================================================
  // ENTC CODING CLUB - APPLICATION STATE & DATASETS
  // =========================================================================

  // Initial Mock State
  const state = {
    currentRole: 'member', // 'visitor' | 'member' | 'admin'
    currentView: 'home',
    theme: 'dark',
    activeEventStatusTab: 'upcoming',
    activeAdminTab: 'verification',
    leaderboardPeriod: 'all',
    leaderboardMode: 'overall',
    
    // Logged in user models
    users: {
      member: {
        id: 1,
        name: 'Aarav Shah',
        email: 'aarav.s@entc.college.edu',
        role: 'MEMBER',
        department: 'ENTC',
        year: 'TE',
        designation: 'Community Lead',
        bio: 'Passionate about digital signal processing, algorithms, and full-stack web applications. Building projects that bridge hardware with elegant code.',
        skills: ['C++', 'Python', 'Algorithms', 'TypeScript', 'React'],
        hackerrank: 'aarav_coder',
        points: 2480,
        solved: 18,
        hideEmail: true,
        achievements: ['🏆 1st Place — Fall Sprint 2025', '⭐ Top Contributor ENTC 2025', '⚡ HackerRank Gold Badge (Algorithms)']
      },
      admin: {
        id: 2,
        name: 'Riya Kulkarni',
        email: 'riya.k@entc.college.edu',
        role: 'ADMIN',
        department: 'ENTC',
        year: 'TE',
        designation: 'Club Administrator & Events',
        bio: 'Club admin, open source advocate, and competitive coder. Organizing coding sprints and technical bootcamps for ENTC engineers.',
        skills: ['Web Dev', 'Node.js', 'UI / UX', 'Algorithms', 'Cloud'],
        hackerrank: 'riya_tech',
        points: 2120,
        solved: 15,
        hideEmail: false,
        achievements: ['🛡️ Lead Organizer — CodeRush 2026', '🥈 2nd Place — Winter CodeFest', '🚀 Hackathon Finalist']
      }
    },

    // Events Dataset
    events: [
      {
        id: 1,
        title: 'CodeRush: The Fall Sprint',
        category: 'contest',
        categoryLabel: 'Coding Contest',
        status: 'upcoming',
        date: 'Nov 28, 2026 · 10:00 AM',
        duration: '3 hours',
        venue: 'HackerRank (Online)',
        isOnline: true,
        capacity: 60,
        registeredCount: 43,
        isRegistered: true,
        eligibility: 'Open to all ENTC & Computer students',
        organizer: 'Riya Kulkarni & Manas Patil',
        description: 'A 3-hour competitive programming sprint featuring 5 algorithmic challenges ranging from strings & greedy problems to dynamic programming. Verified submissions automatically feed into the club leaderboard.',
        rules: 'Standard HackerRank rules apply. Plagiarism detection is enabled. Language choices: C, C++, Java, Python.'
      },
      {
        id: 2,
        title: 'Web, from zero to live',
        category: 'workshop',
        categoryLabel: 'Workshop',
        status: 'upcoming',
        date: 'Dec 04, 2026 · 2:30 PM',
        duration: '2.5 hours',
        venue: 'Lab 204, Tech Complex',
        isOnline: false,
        capacity: 35,
        registeredCount: 29,
        isRegistered: false,
        eligibility: 'Beginners & First Year students welcome',
        organizer: 'Sana Naik & Aarav Shah',
        description: 'Hands-on frontend masterclass. Learn how to structure clean HTML, style with modern responsive CSS, and deploy your live portfolio onto the web in one afternoon.',
        rules: 'Please bring your own laptop with VS Code and Git installed.'
      },
      {
        id: 3,
        title: 'Open Source, Open Doors',
        category: 'activity',
        categoryLabel: 'Club Activity',
        status: 'upcoming',
        date: 'Dec 12, 2026 · 4:00 PM',
        duration: '90 mins',
        venue: 'Auditorium Hall B',
        isOnline: false,
        capacity: 100,
        registeredCount: 52,
        isRegistered: false,
        eligibility: 'All students & faculty welcome',
        organizer: 'ENTC Core Committee',
        description: 'Meet local student contributors, explore beginner-friendly open-source repositories, and learn how to make your very first pull request on GitHub.',
        rules: 'Free entry for all registered students.'
      },
      {
        id: 4,
        title: 'Algorithm Arena #3: Dynamic Programming',
        category: 'contest',
        categoryLabel: 'Coding Contest',
        status: 'ongoing',
        date: 'Live Now · Ends 6:00 PM',
        duration: '4 hours',
        venue: 'HackerRank (Online)',
        isOnline: true,
        capacity: 80,
        registeredCount: 68,
        isRegistered: true,
        eligibility: 'All ENTC Batches',
        organizer: 'Manas Patil',
        description: 'Focus sprint purely dedicated to 1D and 2D dynamic programming, knapsack variations, and memoization techniques.',
        rules: 'Leaderboard frozen during the last 30 minutes.'
      },
      {
        id: 5,
        title: 'Hardware Meets Code: IoT Bootcamp',
        category: 'workshop',
        categoryLabel: 'Workshop',
        status: 'completed',
        date: 'Oct 15, 2026 · 10:00 AM',
        duration: 'Full Day',
        venue: 'Embedded Systems Lab',
        isOnline: false,
        capacity: 40,
        registeredCount: 40,
        isRegistered: true,
        eligibility: 'SE & TE ENTC',
        organizer: 'Rohan Deshmukh',
        description: 'Connecting ESP32 microcontrollers with MQTT cloud brokers and displaying real-time sensor telemetries on web dashboards.',
        rules: 'Finished with 8 team projects successfully demonstrated.'
      },
      {
        id: 6,
        title: 'Campus Hackathon 2026',
        category: 'hackathon',
        categoryLabel: 'Hackathon',
        status: 'upcoming',
        date: 'Jan 18, 2027 · 9:00 AM',
        duration: '24 hours',
        venue: 'Innovation Center',
        isOnline: false,
        capacity: 50,
        registeredCount: 38,
        isRegistered: false,
        eligibility: 'Cross-department teams (2-4 members)',
        organizer: 'Club Advisory Board',
        description: '24-hour build sprint addressing campus sustainability, smart communication, and student productivity tools.',
        rules: 'Hardware and software tracks provided. Cash prizes for top 3 teams.'
      }
    ],

    // Member Directory Dataset
    members: [
      {
        id: 1,
        name: 'Aarav Shah',
        year: 'TE',
        department: 'ENTC',
        designation: 'Community Lead',
        role: 'Lead',
        skills: ['C++', 'Python', 'Algorithms', 'TypeScript'],
        hackerrank: 'aarav_coder',
        points: 2480,
        solved: 18,
        bio: 'Signal processing explorer and competitive programmer. Interested in system architecture and community mentoring.',
        achievements: ['1st Place Fall Sprint', 'LeetCode 500+'],
        email: 'aarav.s@entc.college.edu'
      },
      {
        id: 2,
        name: 'Riya Kulkarni',
        year: 'TE',
        department: 'ENTC',
        designation: 'Events & Club Admin',
        role: 'Lead',
        skills: ['Web Dev', 'Node.js', 'UI / UX', 'Algorithms'],
        hackerrank: 'riya_tech',
        points: 2120,
        solved: 15,
        bio: 'Building seamless digital experiences. Love organizing workshops and competitive code sprints for our department.',
        achievements: ['Organizer CodeRush 2026', 'Top 5 Hackathon'],
        email: 'riya.k@entc.college.edu'
      },
      {
        id: 3,
        name: 'Manas Patil',
        year: 'SE',
        department: 'ENTC',
        designation: 'Contest Coordinator',
        role: 'Coordinator',
        skills: ['Java', 'Algorithms', 'Graph Theory'],
        hackerrank: 'manas_p',
        points: 1860,
        solved: 12,
        bio: 'Graph algorithms enthusiast and competitive math solver. Always up for a quick 1v1 coding contest.',
        achievements: ['Top 3 Winter CodeFest', 'HackerRank 5-Star'],
        email: 'manas.p@entc.college.edu'
      },
      {
        id: 4,
        name: 'Sana Naik',
        year: 'SE',
        department: 'Computer',
        designation: 'Frontend Lead',
        role: 'Coordinator',
        skills: ['Product Design', 'React', 'CSS', 'Figma'],
        hackerrank: 'sana_designs',
        points: 1540,
        solved: 10,
        bio: 'Passionate about craft, accessibility, and micro-interactions in software interfaces.',
        achievements: ['Best UI Design 2025'],
        email: 'sana.n@comp.college.edu'
      },
      {
        id: 5,
        name: 'Rohan Deshmukh',
        year: 'BE',
        department: 'ENTC',
        designation: 'Hardware & IoT Lead',
        role: 'Lead',
        skills: ['Embedded C', 'IoT', 'ESP32', 'Python'],
        hackerrank: 'rohan_iot',
        points: 1420,
        solved: 9,
        bio: 'Working with microcontrollers, sensors, and firmware. Bringing hardware to life with clean embedded code.',
        achievements: ['Robotics Expo Gold', 'IoT Hackathon 1st'],
        email: 'rohan.d@entc.college.edu'
      },
      {
        id: 6,
        name: 'Ananya Joshi',
        year: 'SE',
        department: 'IT',
        designation: 'Member',
        role: 'Member',
        skills: ['Python', 'Machine Learning', 'Data Analysis'],
        hackerrank: 'ananya_ml',
        points: 1290,
        solved: 8,
        bio: 'Exploring neural networks and applied data science. Keen on participating in algorithmic data challenges.',
        achievements: ['AI Sprint Top 5'],
        email: 'ananya.j@it.college.edu'
      },
      {
        id: 7,
        name: 'Tanvi Kadam',
        year: 'TE',
        department: 'Computer',
        designation: 'Member',
        role: 'Member',
        skills: ['Go', 'Docker', 'Cloud Systems'],
        hackerrank: 'tanvi_cloud',
        points: 1120,
        solved: 7,
        bio: 'Backend services, containerization, and distributed systems enthusiast.',
        achievements: ['Cloud Challenge 2nd'],
        email: 'tanvi.k@comp.college.edu'
      },
      {
        id: 8,
        name: 'Vikram Shinde',
        year: 'FE',
        department: 'ENTC',
        designation: 'Active Member',
        role: 'Member',
        skills: ['C', 'Data Structures', 'Python'],
        hackerrank: 'vikram_first',
        points: 850,
        solved: 5,
        bio: 'First-year student learning C and problem solving. Eager to take part in every coding sprint.',
        achievements: ['Freshman Best Performer'],
        email: 'vikram.s@entc.college.edu'
      }
    ],

    // Admin Verification Queue
    pendingResults: [
      {
        id: 101,
        contestName: 'CodeRush: Fall Sprint',
        studentName: 'Vikram Shinde',
        hackerrankUsername: 'vikram_first',
        officialRank: 12,
        solved: 4,
        points: 130,
        status: 'PENDING'
      },
      {
        id: 102,
        contestName: 'CodeRush: Fall Sprint',
        studentName: 'Manas Patil',
        hackerrankUsername: 'manas_p',
        officialRank: 3,
        solved: 5,
        points: 215,
        status: 'PENDING'
      },
      {
        id: 103,
        contestName: 'Algorithm Arena #3',
        studentName: 'Ananya Joshi',
        hackerrankUsername: 'ananya_ml',
        officialRank: 19,
        solved: 3,
        points: 90,
        status: 'PENDING'
      }
    ],

    // Announcements
    announcements: [
      {
        id: 1,
        title: 'HackerRank CodeRush Fall Sprint 2026 is LIVE!',
        body: 'Link your verified HackerRank handle in your profile to automatically claim club points.',
        date: 'Today'
      },
      {
        id: 2,
        title: 'Weekly Peer Code Labs every Wednesday at 4:30 PM',
        body: 'Join us in Lab 204 for algorithmic problem solving, pair programming, and mock interviews.',
        date: '2 days ago'
      },
      {
        id: 3,
        title: 'Leaderboard Snapshot for November Finalized',
        body: 'Congratulations to top 3 leaders: Aarav Shah, Riya Kulkarni, and Manas Patil.',
        date: '1 week ago'
      }
    ],

    // Audit Log History
    auditLogs: [
      {
        timestamp: '18 Nov, 09:15',
        actor: 'Riya Kulkarni (Admin)',
        action: 'PUBLISH_EVENT',
        entity: 'Event: Campus Hackathon 2026',
        result: 'Verified & published'
      },
      {
        timestamp: '17 Nov, 16:40',
        actor: 'Riya Kulkarni (Admin)',
        action: 'VERIFY_RESULT',
        entity: 'Result: Aarav Shah (CodeRush)',
        result: '+280 pts added to leaderboard'
      },
      {
        timestamp: '16 Nov, 11:20',
        actor: 'Riya Kulkarni (Admin)',
        action: 'POST_ANNOUNCEMENT',
        entity: 'Announcement #1',
        result: 'Displayed on homepage'
      }
    ]
  };

  // =========================================================================
  // DOM ELEMENTS CACHE
  // =========================================================================
  const themeToggle = document.querySelector('.theme-toggle');
  const mainNav = document.getElementById('main-navigation');
  const menuButton = document.querySelector('.menu-toggle');
  const header = document.querySelector('.site-header');
  const headerUserContainer = document.getElementById('header-user-container');
  const adminNavItem = document.getElementById('admin-nav-item');
  const toastContainer = document.getElementById('toast-container');

  // =========================================================================
  // THEME MANAGEMENT (Consistent with existing styles)
  // =========================================================================
  const setTheme = (theme, persist = false) => {
    state.theme = theme;
    const isLight = theme === 'light';
    document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
    themeToggle?.setAttribute('aria-pressed', String(isLight));
    themeToggle?.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} mode`);
    if (persist) {
      try {
        localStorage.setItem('ecc-theme', theme);
      } catch (e) {
        // storage disabled fallback
      }
    }
  };

  try {
    const savedTheme = localStorage.getItem('ecc-theme');
    if (savedTheme === 'light') setTheme('light');
    else setTheme('dark');
  } catch (e) {
    setTheme('dark');
  }

  themeToggle?.addEventListener('click', () => {
    const nextTheme = state.theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme, true);
  });

  // =========================================================================
  // TOAST NOTIFICATION SYSTEM
  // =========================================================================
  const showToast = (message, type = 'info') => {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
    toast.innerHTML = `<span style="font-weight:700;">${icon}</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3800);
  };

  // =========================================================================
  // NAVIGATION & VIEW ROUTING
  // =========================================================================
  const switchView = (targetView, scrollToTop = true) => {
    state.currentView = targetView;
    const views = document.querySelectorAll('.page-view');
    views.forEach(v => v.classList.remove('active'));

    const targetElement = document.getElementById(`view-${targetView}`);
    if (targetElement) {
      targetElement.classList.add('active');
    } else {
      document.getElementById('view-home')?.classList.add('active');
      state.currentView = 'home';
    }

    // Update main nav active state
    mainNav?.querySelectorAll('a[data-nav]').forEach(link => {
      const linkNav = link.getAttribute('data-nav');
      link.classList.toggle('active', linkNav === state.currentView);
    });

    // Close mobile nav if open
    if (header?.classList.contains('menu-open')) {
      header.classList.remove('menu-open');
      menuButton?.setAttribute('aria-expanded', 'false');
    }

    if (scrollToTop) window.scrollTo({ top: 0, behavior: 'smooth' });

    // Re-render target view components
    if (state.currentView === 'events') renderEventsGrid();
    if (state.currentView === 'members') renderMembersGrid();
    if (state.currentView === 'leaderboard') renderLeaderboard();
    if (state.currentView === 'admin') renderAdminPortal();
  };

  // Listen to clicks on data-nav elements
  document.addEventListener('click', (e) => {
    const navLink = e.target.closest('[data-nav]');
    if (navLink) {
      e.preventDefault();
      const targetNav = navLink.getAttribute('data-nav');
      if (targetNav === 'about') {
        // About is a section on the home view, so reveal that view before scrolling.
        if (state.currentView !== 'home') switchView('home', false);
        else if (header?.classList.contains('menu-open')) {
          header.classList.remove('menu-open');
          menuButton?.setAttribute('aria-expanded', 'false');
        }
        mainNav?.querySelectorAll('a[data-nav]').forEach(link => {
          link.classList.toggle('active', link.getAttribute('data-nav') === 'about');
        });
        try { history.pushState(null, '', '#about'); } catch (err) {}
        requestAnimationFrame(() => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
      switchView(targetNav);
      try {
        history.pushState(null, '', `#${targetNav}`);
      } catch (err) {}
    }
  });

  // Handle URL hash on load
  const initHashRoute = () => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'about') {
      switchView('home', false);
      mainNav?.querySelectorAll('a[data-nav]').forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-nav') === 'about');
      });
      requestAnimationFrame(() => {
        document.getElementById('about')?.scrollIntoView({ block: 'start' });
      });
      return;
    }
    if (['home', 'events', 'members', 'leaderboard', 'admin'].includes(hash)) {
      if (hash === 'admin' && state.currentRole !== 'admin') {
        switchView('home');
      } else {
        switchView(hash);
      }
    } else {
      switchView('home');
    }
  };

  window.addEventListener('hashchange', initHashRoute);

  // Mobile menu toggle
  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    header?.classList.toggle('menu-open', !isOpen);
  });

  // =========================================================================
  // USER ROLE SWITCHER & HEADER ACCOUNT COMPONENT
  // =========================================================================
  const updateRoleState = (newRole) => {
    state.currentRole = newRole;

    // Update demo pills UI
    document.querySelectorAll('.demo-pill').forEach(btn => {
      const r = btn.dataset.role;
      const isActive = r === newRole;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    // Admin nav item visibility
    if (adminNavItem) {
      adminNavItem.style.display = newRole === 'admin' ? 'flex' : 'none';
    }

    // If on admin view and switched away from admin, navigate to home
    if (state.currentView === 'admin' && newRole !== 'admin') {
      switchView('home');
    }

    renderHeaderUser();
    renderHomePreviews();
    renderEventsGrid();
    showToast(`Switched perspective to: ${newRole.toUpperCase()}`, 'info');
  };

  // Demo bar buttons
  document.querySelectorAll('.demo-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const role = btn.dataset.role;
      updateRoleState(role);
    });
  });

  const renderHeaderUser = () => {
    if (!headerUserContainer) return;

    if (state.currentRole === 'visitor') {
      headerUserContainer.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="button button-small button-outline" type="button" id="header-signin-btn">Sign in</button>
          <button class="button button-small button-primary" type="button" id="header-join-btn">Join Club</button>
        </div>
      `;
      document.getElementById('header-signin-btn')?.addEventListener('click', () => openAuthModal('signin'));
      document.getElementById('header-join-btn')?.addEventListener('click', () => openAuthModal('signup'));
    } else {
      const activeUser = state.users[state.currentRole] || state.users.member;
      const initials = activeUser.name.split(' ').map(n => n[0]).join('');
      const badgeClass = activeUser.role === 'ADMIN' ? 'badge-admin' : 'badge-member';

      headerUserContainer.innerHTML = `
        <div style="position:relative;">
          <button class="user-menu-btn" id="user-menu-trigger" type="button" aria-expanded="false">
            <span class="user-avatar-sm">${initials}</span>
            <span style="font-weight:700;">${activeUser.name.split(' ')[0]}</span>
            <span class="role-badge ${badgeClass}">${activeUser.role}</span>
            <span style="font-size:9px;color:var(--muted);">▾</span>
          </button>
          <div class="user-dropdown" id="user-dropdown-menu">
            <div class="user-dropdown-header">
              <div class="user-dropdown-name">${activeUser.name}</div>
              <div class="user-dropdown-email">${activeUser.email}</div>
            </div>
            <button class="user-dropdown-item" type="button" id="user-menu-profile">
              <span>👤</span> View My Profile
            </button>
            <button class="user-dropdown-item" type="button" id="user-menu-settings">
              <span>⚙️</span> Account Settings
            </button>
            ${activeUser.role === 'ADMIN' ? `
              <button class="user-dropdown-item" type="button" id="user-menu-admin" style="color:var(--pink);">
                <span>🛡️</span> Admin Console
              </button>
            ` : ''}
            <div style="border-top:1px solid var(--line);margin:4px 0;"></div>
            <button class="user-dropdown-item danger-item" type="button" id="user-menu-logout">
              <span>🚪</span> Sign Out
            </button>
          </div>
        </div>
      `;

      const trigger = document.getElementById('user-menu-trigger');
      const menu = document.getElementById('user-dropdown-menu');

      trigger?.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = menu?.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      });

      document.getElementById('user-menu-profile')?.addEventListener('click', () => {
        menu?.classList.remove('is-open');
        openMemberProfile(activeUser.id);
      });

      document.getElementById('user-menu-settings')?.addEventListener('click', () => {
        menu?.classList.remove('is-open');
        openModal('modal-account-settings');
      });

      document.getElementById('user-menu-admin')?.addEventListener('click', () => {
        menu?.classList.remove('is-open');
        switchView('admin');
      });

      document.getElementById('user-menu-logout')?.addEventListener('click', () => {
        menu?.classList.remove('is-open');
        updateRoleState('visitor');
        showToast('Signed out successfully', 'info');
      });
    }
  };

  // Close dropdown on click outside
  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('user-dropdown-menu');
    const trigger = document.getElementById('user-menu-trigger');
    if (dropdown && !dropdown.contains(e.target) && !trigger?.contains(e.target)) {
      dropdown.classList.remove('is-open');
      trigger?.setAttribute('aria-expanded', 'false');
    }
  });

  // =========================================================================
  // EVENTS MODULE
  // =========================================================================
  const renderEventsGrid = () => {
    const container = document.getElementById('events-grid-container');
    const emptyState = document.getElementById('events-empty-state');
    const countLabel = document.getElementById('event-count-label');
    if (!container) return;

    const searchTerm = document.getElementById('event-search-input')?.value.toLowerCase().trim() || '';
    const category = document.getElementById('event-category-select')?.value || 'all';
    const statusTab = state.activeEventStatusTab;

    // Filter events
    const filtered = state.events.filter(ev => {
      const matchesStatus = ev.status === statusTab;
      const matchesCat = category === 'all' || ev.category === category;
      const matchesSearch = !searchTerm || 
        ev.title.toLowerCase().includes(searchTerm) || 
        ev.description.toLowerCase().includes(searchTerm) ||
        ev.venue.toLowerCase().includes(searchTerm);
      return matchesStatus && matchesCat && matchesSearch;
    });

    // Update counts on tabs
    const upcomingCount = state.events.filter(e => e.status === 'upcoming').length;
    const ongoingCount = state.events.filter(e => e.status === 'ongoing').length;
    const completedCount = state.events.filter(e => e.status === 'completed').length;
    
    if (document.getElementById('count-tab-upcoming')) document.getElementById('count-tab-upcoming').textContent = upcomingCount;
    if (document.getElementById('count-tab-ongoing')) document.getElementById('count-tab-ongoing').textContent = ongoingCount;
    if (document.getElementById('count-tab-completed')) document.getElementById('count-tab-completed').textContent = completedCount;

    if (countLabel) countLabel.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'event' : 'events'}`;

    if (filtered.length === 0) {
      container.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    container.innerHTML = filtered.map(ev => {
      const pct = Math.min(100, Math.round((ev.registeredCount / ev.capacity) * 100));
      const isFull = ev.registeredCount >= ev.capacity;
      const isRegistered = ev.isRegistered && state.currentRole !== 'visitor';
      const statusBadgeClass = ev.status === 'ongoing' ? 'badge-ongoing' : ev.status === 'completed' ? 'badge-completed' : 'badge-upcoming';
      const statusLabel = ev.status === 'ongoing' ? 'LIVE NOW' : ev.status === 'completed' ? 'COMPLETED' : 'UPCOMING';

      return `
        <article class="event-card-full" data-id="${ev.id}">
          <div class="event-card-banner" style="background-color:#1c142b;">
            <div class="event-banner-content">
              <span class="badge ${statusBadgeClass}">${statusLabel}</span>
              <span class="badge badge-hackerrank" style="background:rgba(255,255,255,0.08);color:#fff;border-color:rgba(255,255,255,0.2);">
                ${ev.categoryLabel}
              </span>
            </div>
          </div>
          <div class="event-card-full-body">
            <h3>${ev.title}</h3>
            <p>${ev.description}</p>
            <div class="event-details-list">
              <div class="event-detail-item">
                <i>◷</i> <span>${ev.date} (${ev.duration})</span>
              </div>
              <div class="event-detail-item">
                <i>⌖</i> <span>${ev.venue}</span>
              </div>
              <div class="event-detail-item">
                <i>ℹ</i> <span>${ev.eligibility}</span>
              </div>
            </div>
            <div class="capacity-wrap">
              <div class="capacity-meta">
                <span>Registration Capacity</span>
                <strong>${ev.registeredCount} / ${ev.capacity} seats (${pct}%)</strong>
              </div>
              <div class="capacity-bar">
                <div class="capacity-fill" style="width:${pct}%;"></div>
              </div>
            </div>
            <div class="event-card-full-actions">
              ${ev.status === 'completed' ? `
                <button class="button button-small button-outline view-event-btn" data-id="${ev.id}" type="button" style="width:100%;">
                  View Results & Winners ↗
                </button>
              ` : `
                <button class="button button-small ${isRegistered ? 'button-outline' : 'button-primary'} event-reg-action-btn" 
                  data-id="${ev.id}" type="button" ${isFull && !isRegistered ? 'disabled style="opacity:0.6;"' : ''}>
                  ${isRegistered ? '✓ Registered (Cancel)' : isFull ? 'Capacity Full' : 'Register Now →'}
                </button>
                <button class="button button-small button-outline view-event-btn" data-id="${ev.id}" type="button">
                  Details ↗
                </button>
              `}
            </div>
          </div>
        </article>
      `;
    }).join('');
  };

  // Status Tabs event listener
  document.querySelectorAll('[data-status-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-status-tab]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeEventStatusTab = tab.dataset.statusTab;
      renderEventsGrid();
    });
  });

  // Filter change listeners
  document.getElementById('event-search-input')?.addEventListener('input', renderEventsGrid);
  document.getElementById('event-category-select')?.addEventListener('change', renderEventsGrid);
  document.getElementById('events-reset-filter-btn')?.addEventListener('click', () => {
    if (document.getElementById('event-search-input')) document.getElementById('event-search-input').value = '';
    if (document.getElementById('event-category-select')) document.getElementById('event-category-select').value = 'all';
    renderEventsGrid();
  });

  // Interactive Registration Click
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.event-reg-action-btn');
    if (!btn) return;
    const eventId = parseInt(btn.dataset.id, 10);
    const ev = state.events.find(x => x.id === eventId);
    if (!ev) return;

    if (state.currentRole === 'visitor') {
      openAuthModal('signin');
      showToast('Please sign in to register for events', 'info');
      return;
    }

    if (ev.isRegistered) {
      // Cancel registration
      ev.isRegistered = false;
      ev.registeredCount = Math.max(0, ev.registeredCount - 1);
      showToast(`Cancelled registration for: ${ev.title}`, 'info');
    } else {
      // Register
      if (ev.registeredCount >= ev.capacity) {
        showToast('Event is currently at full capacity', 'error');
        return;
      }
      ev.isRegistered = true;
      ev.registeredCount += 1;
      showToast(`Success! You are confirmed for: ${ev.title} (Ticket #ECC-${Math.floor(1000 + Math.random() * 9000)})`, 'success');
    }

    renderEventsGrid();
    renderHomePreviews();
  });

  // Event Details Modal
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.view-event-btn');
    if (!btn) return;
    const eventId = parseInt(btn.dataset.id, 10);
    const ev = state.events.find(x => x.id === eventId);
    if (!ev) return;

    const modal = document.getElementById('modal-event-detail');
    const badge = document.getElementById('modal-event-category-badge');
    const body = document.getElementById('modal-event-body');
    if (!modal || !body) return;

    if (badge) {
      badge.textContent = ev.categoryLabel;
      badge.className = `badge ${ev.status === 'ongoing' ? 'badge-ongoing' : ev.status === 'completed' ? 'badge-completed' : 'badge-upcoming'}`;
    }

    const pct = Math.min(100, Math.round((ev.registeredCount / ev.capacity) * 100));
    const isRegistered = ev.isRegistered && state.currentRole !== 'visitor';

    body.innerHTML = `
      <h2 style="font-size:22px;margin:0 0 10px;">${ev.title}</h2>
      <p style="color:var(--muted);font-size:13px;line-height:1.7;margin-bottom:20px;">${ev.description}</p>
      
      <div style="background:rgba(255,255,255,0.03);border:1px solid var(--line);border-radius:10px;padding:16px;margin-bottom:20px;">
        <h4 style="margin:0 0 10px;font-size:12px;color:var(--pink);">EVENT SPECIFICATIONS</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:12px;font-size:12px;">
          <div><span style="color:var(--muted);">Date & Time:</span> <strong>${ev.date}</strong></div>
          <div><span style="color:var(--muted);">Duration:</span> <strong>${ev.duration}</strong></div>
          <div><span style="color:var(--muted);">Venue / Link:</span> <strong>${ev.venue}</strong></div>
          <div><span style="color:var(--muted);">Eligibility:</span> <strong>${ev.eligibility}</strong></div>
          <div><span style="color:var(--muted);">Coordinators:</span> <strong>${ev.organizer}</strong></div>
        </div>
      </div>

      <div style="margin-bottom:20px;">
        <h4 style="margin:0 0 8px;font-size:12px;color:var(--cyan);">RULES & PREREQUISITES</h4>
        <p style="font-size:12px;color:#c9c3d4;margin:0;">${ev.rules}</p>
      </div>

      <div class="capacity-wrap" style="margin-bottom:24px;">
        <div class="capacity-meta">
          <span>Attendee Seats Filled</span>
          <strong>${ev.registeredCount} / ${ev.capacity} confirmed</strong>
        </div>
        <div class="capacity-bar">
          <div class="capacity-fill" style="width:${pct}%;"></div>
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:12px;">
        <button class="button button-small button-outline" type="button" data-close-modal="modal-event-detail">Close</button>
        ${ev.status !== 'completed' ? `
          <button class="button button-small ${isRegistered ? 'button-outline' : 'button-primary'} event-reg-action-btn" data-id="${ev.id}" type="button">
            ${isRegistered ? 'Cancel My Registration' : 'Confirm Registration →'}
          </button>
        ` : ''}
      </div>
    `;

    openModal('modal-event-detail');
  });

  // =========================================================================
  // MEMBER DIRECTORY MODULE
  // =========================================================================
  const renderMembersGrid = () => {
    const container = document.getElementById('members-grid-container');
    const emptyState = document.getElementById('members-empty-state');
    const countLabel = document.getElementById('member-count-label');
    if (!container) return;

    const searchTerm = document.getElementById('member-search-input')?.value.toLowerCase().trim() || '';
    const year = document.getElementById('member-year-select')?.value || 'all';
    const dept = document.getElementById('member-dept-select')?.value || 'all';
    const role = document.getElementById('member-role-select')?.value || 'all';
    const sort = document.getElementById('member-sort-select')?.value || 'points';

    let list = state.members.filter(m => {
      const matchesYear = year === 'all' || m.year === year;
      const matchesDept = dept === 'all' || m.department === dept;
      const matchesRole = role === 'all' || m.role === role;
      const matchesSearch = !searchTerm ||
        m.name.toLowerCase().includes(searchTerm) ||
        m.hackerrank.toLowerCase().includes(searchTerm) ||
        m.skills.some(s => s.toLowerCase().includes(searchTerm));
      return matchesYear && matchesDept && matchesRole && matchesSearch;
    });

    // Sorting
    if (sort === 'points') {
      list.sort((a, b) => b.points - a.points);
    } else if (sort === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'year') {
      list.sort((a, b) => a.year.localeCompare(b.year));
    }

    if (countLabel) countLabel.textContent = `Showing ${list.length} ${list.length === 1 ? 'member' : 'members'}`;

    if (list.length === 0) {
      container.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    container.innerHTML = list.map(m => {
      const initials = m.name.split(' ').map(n => n[0]).join('');
      return `
        <article class="member-card-full" data-id="${m.id}">
          <div class="member-card-top">
            <div class="member-avatar-lg">${initials}</div>
            <div class="member-meta-title">
              <h3>${m.name}</h3>
              <p>${m.designation}</p>
            </div>
          </div>
          <div class="member-dept-year">${m.department} Engineering · Year ${m.year}</div>
          <p class="member-bio">${m.bio}</p>
          <div class="member-skills-tags">
            ${m.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
          </div>
          <div class="member-footer-stats">
            <span class="member-points-stat"><span>${m.points.toLocaleString()}</span> XP</span>
            <button class="text-link view-profile-btn" data-id="${m.id}" type="button" style="background:none;border:0;cursor:pointer;">
              View Profile <span>↗</span>
            </button>
          </div>
        </article>
      `;
    }).join('');
  };

  // Member filter listeners
  document.getElementById('member-search-input')?.addEventListener('input', renderMembersGrid);
  document.getElementById('member-year-select')?.addEventListener('change', renderMembersGrid);
  document.getElementById('member-dept-select')?.addEventListener('change', renderMembersGrid);
  document.getElementById('member-role-select')?.addEventListener('change', renderMembersGrid);
  document.getElementById('member-sort-select')?.addEventListener('change', renderMembersGrid);
  document.getElementById('members-reset-filter-btn')?.addEventListener('click', () => {
    if (document.getElementById('member-search-input')) document.getElementById('member-search-input').value = '';
    if (document.getElementById('member-year-select')) document.getElementById('member-year-select').value = 'all';
    if (document.getElementById('member-dept-select')) document.getElementById('member-dept-select').value = 'all';
    if (document.getElementById('member-role-select')) document.getElementById('member-role-select').value = 'all';
    renderMembersGrid();
  });

  // Member Profile Viewer
  const openMemberProfile = (memberId) => {
    const member = state.members.find(m => m.id === memberId) || state.users.member;
    const body = document.getElementById('modal-profile-body');
    if (!body) return;

    const initials = member.name.split(' ').map(n => n[0]).join('');
    const isCurrentUser = (state.currentRole === 'member' && member.id === 1) || 
                          (state.currentRole === 'admin' && member.id === 2);

    body.innerHTML = `
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px;">
        <div class="member-avatar-lg" style="width:64px;height:64px;font-size:20px;">${initials}</div>
        <div>
          <h2 style="font-size:20px;margin:0 0 4px;">${member.name}</h2>
          <div style="color:var(--pink);font-weight:700;font-size:12px;margin-bottom:4px;">${member.designation}</div>
          <div style="font:11px var(--mono);color:var(--muted);">${member.department} · Year ${member.year} · Department of ENTC</div>
        </div>
      </div>

      <div style="background:rgba(255,255,255,0.03);border:1px solid var(--line);border-radius:10px;padding:16px;margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="font:700 11px var(--mono);color:var(--muted);">HACKERRANK IDENTITY</span>
          <span class="badge badge-hackerrank">✓ VERIFIED PROFILE</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <a href="https://hackerrank.com/${member.hackerrank}" target="_blank" rel="noopener noreferrer" style="color:var(--cyan);font-family:var(--mono);font-size:13px;display:flex;align-items:center;gap:6px;">
            <span>hackerrank.com/${member.hackerrank}</span> <span>↗</span>
          </a>
          <div style="font:700 14px var(--mono);color:#fff;">${member.points.toLocaleString()} <span style="font-size:10px;color:var(--pink);">XP</span></div>
        </div>
      </div>

      <div style="margin-bottom:20px;">
        <h4 style="margin:0 0 6px;font-size:12px;color:var(--muted);">ABOUT</h4>
        <p style="font-size:12px;line-height:1.7;color:#ddd8e7;margin:0;">${member.bio}</p>
      </div>

      <div style="margin-bottom:20px;">
        <h4 style="margin:0 0 8px;font-size:12px;color:var(--muted);">TECHNICAL SKILLS</h4>
        <div class="member-skills-tags">
          ${member.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
        </div>
      </div>

      <div style="margin-bottom:24px;">
        <h4 style="margin:0 0 8px;font-size:12px;color:var(--muted);">VERIFIED ACHIEVEMENTS</h4>
        <ul style="padding-left:18px;margin:0;font-size:12px;color:#d5cfdf;line-height:1.8;">
          ${(member.achievements || ['Verified contest participant']).map(a => `<li>${a}</li>`).join('')}
        </ul>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:16px;">
        <span style="font-size:11px;color:var(--muted);">
          Email: ${member.hideEmail ? '🔒 [Hidden by User]' : member.email}
        </span>
        <div style="display:flex;gap:10px;">
          <button class="button button-small button-outline" type="button" data-close-modal="modal-profile">Close</button>
          ${isCurrentUser ? `
            <button class="button button-small button-primary" type="button" id="trigger-edit-profile-btn">Edit Profile ✎</button>
          ` : ''}
        </div>
      </div>
    `;

    document.getElementById('trigger-edit-profile-btn')?.addEventListener('click', () => {
      closeModal('modal-profile');
      openEditProfileModal(member);
    });

    openModal('modal-profile');
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.view-profile-btn');
    if (!btn) return;
    const memberId = parseInt(btn.dataset.id, 10);
    openMemberProfile(memberId);
  });

  // Edit Profile Modal
  const openEditProfileModal = (member) => {
    document.getElementById('edit-name').value = member.name;
    document.getElementById('edit-bio').value = member.bio;
    document.getElementById('edit-hackerrank').value = member.hackerrank;
    document.getElementById('edit-skills').value = member.skills.join(', ');
    document.getElementById('edit-hide-email').checked = Boolean(member.hideEmail);
    openModal('modal-edit-profile');
  };

  document.getElementById('form-edit-profile')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const activeUser = state.users[state.currentRole] || state.users.member;
    activeUser.name = document.getElementById('edit-name').value.trim();
    activeUser.bio = document.getElementById('edit-bio').value.trim();
    activeUser.hackerrank = document.getElementById('edit-hackerrank').value.trim();
    activeUser.skills = document.getElementById('edit-skills').value.split(',').map(s => s.trim()).filter(Boolean);
    activeUser.hideEmail = document.getElementById('edit-hide-email').checked;

    // Sync back with members list
    const m = state.members.find(x => x.id === activeUser.id);
    if (m) {
      m.name = activeUser.name;
      m.bio = activeUser.bio;
      m.hackerrank = activeUser.hackerrank;
      m.skills = activeUser.skills;
      m.hideEmail = activeUser.hideEmail;
    }

    closeModal('modal-edit-profile');
    renderHeaderUser();
    renderMembersGrid();
    renderLeaderboard();
    showToast('Profile updated successfully!', 'success');
  });

  // =========================================================================
  // LEADERBOARD MODULE
  // =========================================================================
  const renderLeaderboard = () => {
    const podium = document.getElementById('leaderboard-podium');
    const tableBody = document.getElementById('leaderboard-table-body');
    if (!tableBody) return;

    const searchTerm = document.getElementById('leaderboard-search-input')?.value.toLowerCase().trim() || '';
    const dept = document.getElementById('leaderboard-dept-select')?.value || 'all';

    let list = [...state.members].filter(m => {
      const matchDept = dept === 'all' || m.department === dept;
      const matchSearch = !searchTerm || m.name.toLowerCase().includes(searchTerm) || m.hackerrank.toLowerCase().includes(searchTerm);
      return matchDept && matchSearch;
    });

    list.sort((a, b) => b.points - a.points);

    // Top 3 Podium Cards
    if (podium) {
      if (list.length >= 3) {
        const first = list[0];
        const second = list[1];
        const third = list[2];

        podium.innerHTML = `
          <!-- 2nd Place -->
          <div class="podium-card rank-2">
            <div class="podium-badge">2</div>
            <h3 class="podium-name">${second.name}</h3>
            <div class="podium-dept">${second.department} · Year ${second.year}</div>
            <div class="podium-points">${second.points.toLocaleString()} <small style="font-size:11px;">XP</small></div>
            <a class="podium-hr-link" href="https://hackerrank.com/${second.hackerrank}" target="_blank">
              hackerrank.com/${second.hackerrank} ↗
            </a>
          </div>

          <!-- 1st Place (Elevated Gold) -->
          <div class="podium-card rank-1">
            <div class="podium-badge">1</div>
            <h3 class="podium-name" style="font-size:18px;">${first.name}</h3>
            <div class="podium-dept">${first.department} · Year ${first.year}</div>
            <div class="podium-points">${first.points.toLocaleString()} <small style="font-size:12px;">XP</small></div>
            <a class="podium-hr-link" href="https://hackerrank.com/${first.hackerrank}" target="_blank">
              hackerrank.com/${first.hackerrank} ↗
            </a>
          </div>

          <!-- 3rd Place -->
          <div class="podium-card rank-3">
            <div class="podium-badge">3</div>
            <h3 class="podium-name">${third.name}</h3>
            <div class="podium-dept">${third.department} · Year ${third.year}</div>
            <div class="podium-points">${third.points.toLocaleString()} <small style="font-size:11px;">XP</small></div>
            <a class="podium-hr-link" href="https://hackerrank.com/${third.hackerrank}" target="_blank">
              hackerrank.com/${third.hackerrank} ↗
            </a>
          </div>
        `;
      } else {
        podium.innerHTML = '';
      }
    }

    // Full Table
    tableBody.innerHTML = list.map((m, idx) => {
      const rank = idx + 1;
      const trend = rank === 1 ? '<span class="rank-trend rank-same">—</span>' : 
                    rank % 2 === 0 ? '<span class="rank-trend rank-up">▲ 1</span>' : 
                    '<span class="rank-trend rank-down">▼ 1</span>';
      const rankClass = rank === 1 ? 'color:#f6dc76;font-weight:700;' : 
                        rank === 2 ? 'color:#cdd3ea;font-weight:700;' : 
                        rank === 3 ? 'color:#d97706;font-weight:700;' : '';

      return `
        <tr>
          <td style="${rankClass}">
            <div style="display:flex;align-items:center;gap:6px;">
              <span>#${rank < 10 ? '0' + rank : rank}</span>
              ${trend}
            </div>
          </td>
          <td>
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="user-avatar-sm">${m.name.split(' ').map(n=>n[0]).join('')}</span>
              <strong>${m.name}</strong>
            </div>
          </td>
          <td style="color:var(--muted);font-family:var(--mono);">${m.department} · Year ${m.year}</td>
          <td>
            <a href="https://hackerrank.com/${m.hackerrank}" target="_blank" style="color:var(--cyan);font-family:var(--mono);">
              @${m.hackerrank} ↗
            </a>
          </td>
          <td style="text-align:right;font-family:var(--mono);">${m.solved} solved</td>
          <td style="text-align:right;font-family:var(--mono);">${(m.points * 0.9).toFixed(0)}</td>
          <td style="text-align:right;font-family:var(--mono);font-weight:700;color:#fff;">
            ${m.points.toLocaleString()} <span style="font-size:9px;color:var(--pink);">XP</span>
          </td>
          <td style="text-align:center;">
            <button class="button button-small button-outline view-profile-btn" data-id="${m.id}" type="button" style="padding:6px 10px;font-size:10px;">
              Profile
            </button>
          </td>
        </tr>
      `;
    }).join('');
  };

  // Leaderboard filters
  document.getElementById('leaderboard-search-input')?.addEventListener('input', renderLeaderboard);
  document.getElementById('leaderboard-dept-select')?.addEventListener('change', renderLeaderboard);
  document.querySelectorAll('#leaderboard-period-filters .filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#leaderboard-period-filters .filter-chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.leaderboardPeriod = chip.dataset.period;
      renderLeaderboard();
      showToast(`Filter applied: ${chip.textContent}`, 'info');
    });
  });

  document.getElementById('open-scoring-rules-btn')?.addEventListener('click', () => {
    openModal('modal-scoring-rules');
  });

  // =========================================================================
  // ADMIN PORTAL MODULE
  // =========================================================================
  const renderAdminPortal = () => {
    // Render KPI Metrics
    if (document.getElementById('kpi-members-count')) document.getElementById('kpi-members-count').textContent = state.members.length;
    if (document.getElementById('kpi-events-count')) document.getElementById('kpi-events-count').textContent = state.events.length;
    if (document.getElementById('kpi-pending-count')) document.getElementById('kpi-pending-count').textContent = state.pendingResults.length;
    if (document.getElementById('admin-pending-badge')) document.getElementById('admin-pending-badge').textContent = state.pendingResults.length;

    // Render Panel 1: Pending Contest Verification
    const verificationBody = document.getElementById('admin-verification-table-body');
    if (verificationBody) {
      if (state.pendingResults.length === 0) {
        verificationBody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--muted);">No pending contest results. All submissions verified!</td></tr>`;
      } else {
        verificationBody.innerHTML = state.pendingResults.map(p => `
          <tr>
            <td><strong>${p.contestName}</strong></td>
            <td>${p.studentName}</td>
            <td style="font-family:var(--mono);color:var(--cyan);">@${p.hackerrankUsername}</td>
            <td style="text-align:right;font-family:var(--mono);">#${p.officialRank}</td>
            <td style="text-align:right;font-family:var(--mono);">${p.solved}</td>
            <td style="text-align:right;font-family:var(--mono);font-weight:700;color:var(--pink);">+${p.points} XP</td>
            <td><span class="badge badge-ongoing">${p.status}</span></td>
            <td style="text-align:center;">
              <div style="display:inline-flex;gap:6px;">
                <button class="button button-small button-primary admin-approve-btn" data-id="${p.id}" type="button" style="padding:6px 10px;font-size:10px;">
                  Approve & Sync ✓
                </button>
                <button class="button button-small button-outline admin-reject-btn" data-id="${p.id}" type="button" style="padding:6px 10px;font-size:10px;border-color:var(--red);color:#ff8e91;">
                  Reject ✕
                </button>
              </div>
            </td>
          </tr>
        `).join('');
      }
    }

    // Render Panel 2: Events Management
    const eventsBody = document.getElementById('admin-events-table-body');
    if (eventsBody) {
      eventsBody.innerHTML = state.events.map(ev => `
        <tr>
          <td><strong>${ev.title}</strong></td>
          <td><span class="badge badge-hackerrank">${ev.categoryLabel}</span></td>
          <td>${ev.date}</td>
          <td>${ev.registeredCount} / ${ev.capacity}</td>
          <td><span class="badge ${ev.status === 'ongoing' ? 'badge-ongoing' : ev.status === 'completed' ? 'badge-completed' : 'badge-upcoming'}">${ev.status.toUpperCase()}</span></td>
          <td style="text-align:center;">
            <select class="select-filter admin-status-changer" data-id="${ev.id}" style="padding:4px 8px;font-size:11px;">
              <option value="upcoming" ${ev.status === 'upcoming' ? 'selected' : ''}>Upcoming</option>
              <option value="ongoing" ${ev.status === 'ongoing' ? 'selected' : ''}>Ongoing</option>
              <option value="completed" ${ev.status === 'completed' ? 'selected' : ''}>Completed</option>
              <option value="cancelled" ${ev.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
          </td>
        </tr>
      `).join('');
    }

    // Render Panel 3: Roles & Permissions
    const rolesBody = document.getElementById('admin-roles-table-body');
    if (rolesBody) {
      rolesBody.innerHTML = state.members.map(m => `
        <tr>
          <td><strong>${m.name}</strong></td>
          <td style="font-family:var(--mono);color:var(--muted);">${m.email}</td>
          <td>${m.department} · Year ${m.year}</td>
          <td>
            <select class="select-filter admin-role-changer" data-id="${m.id}" style="padding:4px 8px;font-size:11px;">
              <option value="Member" ${m.role === 'Member' ? 'selected' : ''}>Member</option>
              <option value="Coordinator" ${m.role === 'Coordinator' ? 'selected' : ''}>Coordinator</option>
              <option value="Lead" ${m.role === 'Lead' ? 'selected' : ''}>Club Lead</option>
            </select>
          </td>
          <td><span class="badge badge-completed">ACTIVE</span></td>
          <td style="text-align:center;">
            <button class="button button-small button-outline save-role-btn" data-id="${m.id}" type="button" style="padding:4px 8px;font-size:10px;">
              Save
            </button>
          </td>
        </tr>
      `).join('');
    }

    // Render Panel 4: Announcements
    const announcementsList = document.getElementById('admin-announcements-list');
    if (announcementsList) {
      announcementsList.innerHTML = state.announcements.map(ann => `
        <div style="background:rgba(255,255,255,0.03);border:1px solid var(--line);border-radius:8px;padding:12px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
          <div>
            <strong style="font-size:12px;display:block;margin-bottom:4px;">${ann.title}</strong>
            <p style="font-size:11px;color:var(--muted);margin:0;">${ann.body}</p>
          </div>
          <button class="button button-small button-outline delete-announcement-btn" data-id="${ann.id}" type="button" style="padding:4px 8px;font-size:10px;border-color:var(--red);color:#ff8e91;">
            Delete
          </button>
        </div>
      `).join('');
    }

    // Render Panel 5: Audit Log History
    const auditBody = document.getElementById('admin-audit-table-body');
    if (auditBody) {
      auditBody.innerHTML = state.auditLogs.map(log => `
        <tr>
          <td style="font-family:var(--mono);color:var(--muted);">${log.timestamp}</td>
          <td><strong>${log.actor}</strong></td>
          <td><span class="badge badge-ongoing">${log.action}</span></td>
          <td>${log.entity}</td>
          <td style="color:#4ade80;">${log.result}</td>
        </tr>
      `).join('');
    }
  };

  // Admin Subnavigation Switcher
  document.querySelectorAll('.admin-subnav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-subnav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panelId = btn.dataset.adminPanel;
      document.getElementById(`admin-panel-${panelId}`)?.classList.add('active');
    });
  });

  // Admin Approve Contest Result
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.admin-approve-btn');
    if (!btn) return;
    const resultId = parseInt(btn.dataset.id, 10);
    const resultIndex = state.pendingResults.findIndex(r => r.id === resultId);
    if (resultIndex === -1) return;

    const result = state.pendingResults[resultIndex];
    // Credit points to the member
    const member = state.members.find(m => m.hackerrank === result.hackerrankUsername);
    if (member) {
      member.points += result.points;
      member.solved += result.solved;
    }

    // Append to audit log
    state.auditLogs.unshift({
      timestamp: 'Just now',
      actor: 'Riya Kulkarni (Admin)',
      action: 'VERIFY_RESULT',
      entity: `${result.studentName} (${result.contestName})`,
      result: `+${result.points} XP verified & published`
    });

    state.pendingResults.splice(resultIndex, 1);
    renderAdminPortal();
    renderLeaderboard();
    showToast(`Approved result for ${result.studentName}! Points published to leaderboard.`, 'success');
  });

  // Admin Reject Contest Result
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.admin-reject-btn');
    if (!btn) return;
    const resultId = parseInt(btn.dataset.id, 10);
    const resultIndex = state.pendingResults.findIndex(r => r.id === resultId);
    if (resultIndex === -1) return;

    const result = state.pendingResults[resultIndex];
    state.auditLogs.unshift({
      timestamp: 'Just now',
      actor: 'Riya Kulkarni (Admin)',
      action: 'REJECT_RESULT',
      entity: `${result.studentName} (${result.contestName})`,
      result: 'Rejected per contest rules'
    });

    state.pendingResults.splice(resultIndex, 1);
    renderAdminPortal();
    showToast(`Result rejected for ${result.studentName}`, 'error');
  });

  // Admin Change Event Status
  document.addEventListener('change', (e) => {
    const select = e.target.closest('.admin-status-changer');
    if (!select) return;
    const eventId = parseInt(select.dataset.id, 10);
    const ev = state.events.find(x => x.id === eventId);
    if (!ev) return;

    const oldStatus = ev.status;
    ev.status = select.value;

    state.auditLogs.unshift({
      timestamp: 'Just now',
      actor: 'Riya Kulkarni (Admin)',
      action: 'UPDATE_EVENT_STATUS',
      entity: `${ev.title}`,
      result: `Status changed: ${oldStatus.toUpperCase()} → ${ev.status.toUpperCase()}`
    });

    renderAdminPortal();
    renderEventsGrid();
    renderHomePreviews();
    showToast(`Updated "${ev.title}" status to: ${ev.status.toUpperCase()}`, 'success');
  });

  // Admin Role Update
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.save-role-btn');
    if (!btn) return;
    const memberId = parseInt(btn.dataset.id, 10);
    const select = document.querySelector(`.admin-role-changer[data-id="${memberId}"]`);
    const member = state.members.find(x => x.id === memberId);
    if (select && member) {
      member.role = select.value;
      member.designation = select.value === 'Lead' ? 'Club Lead' : select.value === 'Coordinator' ? 'Event Coordinator' : 'Member';
      state.auditLogs.unshift({
        timestamp: 'Just now',
        actor: 'Riya Kulkarni (Admin)',
        action: 'UPDATE_USER_ROLE',
        entity: `${member.name}`,
        result: `Role updated to ${select.value}`
      });
      renderAdminPortal();
      showToast(`Updated role for ${member.name} to: ${select.value}`, 'success');
    }
  });

  // Admin Post Announcement Form
  document.getElementById('form-new-announcement')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('ann-title').value.trim();
    const body = document.getElementById('ann-body').value.trim();
    if (!title || !body) return;

    state.announcements.unshift({
      id: Date.now(),
      title,
      body,
      date: 'Just now'
    });

    state.auditLogs.unshift({
      timestamp: 'Just now',
      actor: 'Riya Kulkarni (Admin)',
      action: 'POST_ANNOUNCEMENT',
      entity: title,
      result: 'Published to home page'
    });

    // Update home page announcement banner
    const banner = document.getElementById('announcement-text');
    if (banner) banner.textContent = `📢 ${title} — ${body}`;

    document.getElementById('ann-title').value = '';
    document.getElementById('ann-body').value = '';

    renderAdminPortal();
    showToast('Announcement published successfully!', 'success');
  });

  // Admin Delete Announcement
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.delete-announcement-btn');
    if (!btn) return;
    const id = parseInt(btn.dataset.id, 10);
    const idx = state.announcements.findIndex(a => a.id === id);
    if (idx !== -1) {
      state.announcements.splice(idx, 1);
      renderAdminPortal();
      showToast('Announcement removed', 'info');
    }
  });

  // Admin Create Event Modal Triggers
  document.getElementById('admin-create-event-btn')?.addEventListener('click', () => {
    openModal('modal-create-event');
  });
  document.getElementById('events-create-btn')?.addEventListener('click', () => {
    openModal('modal-create-event');
  });

  document.getElementById('form-create-event')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('new-event-title').value.trim();
    const category = document.getElementById('new-event-category').value;
    const capacity = parseInt(document.getElementById('new-event-capacity').value, 10) || 50;
    const date = document.getElementById('new-event-date').value.trim();
    const venue = document.getElementById('new-event-venue').value.trim();
    const desc = document.getElementById('new-event-desc').value.trim();
    const eligibility = document.getElementById('new-event-eligibility').value.trim();

    const categoryLabels = {
      contest: 'Coding Contest',
      workshop: 'Workshop',
      hackathon: 'Hackathon',
      activity: 'Club Activity'
    };

    const newEv = {
      id: Date.now(),
      title,
      category,
      categoryLabel: categoryLabels[category] || 'Event',
      status: 'upcoming',
      date,
      duration: '2 hours',
      venue,
      isOnline: venue.toLowerCase().includes('online'),
      capacity,
      registeredCount: 0,
      isRegistered: false,
      eligibility,
      organizer: 'ENTC Club Leadership',
      description: desc,
      rules: 'Standard event rules apply.'
    };

    state.events.unshift(newEv);
    state.auditLogs.unshift({
      timestamp: 'Just now',
      actor: 'Riya Kulkarni (Admin)',
      action: 'CREATE_EVENT',
      entity: title,
      result: 'Published to schedule'
    });

    closeModal('modal-create-event');
    renderEventsGrid();
    renderHomePreviews();
    renderAdminPortal();
    showToast(`Published new event: "${title}"!`, 'success');
  });

  // =========================================================================
  // HOME PAGE PREVIEWS RENDERING
  // =========================================================================
  const renderHomePreviews = () => {
    // Leaderboard Preview (top 4 coders)
    const lbCard = document.getElementById('home-leaderboard-preview');
    if (lbCard) {
      const top4 = [...state.members].sort((a,b) => b.points - a.points).slice(0, 4);
      lbCard.innerHTML = `
        <div class="board-top">
          <div><span class="board-kicker">CLUB RANKINGS</span><h3>All-time leaders</h3></div>
          <span class="board-select">ALL TIME <b>⌄</b></span>
        </div>
        <div class="board-columns"><span>RANK / MEMBER</span><span>CHALLENGES</span><span>POINTS</span></div>
        ${top4.map((m, idx) => `
          <div class="leader-row ${idx === 0 ? 'rank-first' : ''}">
            <div class="member-cell">
              <span class="rank-number">0${idx + 1}</span>
              <span class="member-avatar avatar-lilac">${m.name.split(' ').map(n=>n[0]).join('')}</span>
              <span class="member-name"><b>${m.name}</b><small>${m.department} · Year ${m.year}</small></span>
            </div>
            <span class="challenge-count">${m.solved} solved</span>
            <strong class="points">${m.points.toLocaleString()} <small>XP</small></strong>
          </div>
        `).join('')}
        <div class="board-bottom">
          <span>VERIFIED HACKERRANK SCORES</span>
          <a href="#leaderboard" data-nav="leaderboard">See full rankings <span>→</span></a>
        </div>
      `;
    }
  };

  // =========================================================================
  // MODAL CONTROLS & AUTH FLOWS
  // =========================================================================
  const openModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('is-active');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('is-active');
      document.body.style.overflow = '';
    }
  };

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(btn.dataset.closeModal);
    });
  });

  // Close modal when clicking backdrop
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal.id);
    });
  });

  // ESC key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.is-active').forEach(m => closeModal(m.id));
    }
  });

  const openAuthModal = (tab = 'signin') => {
    const isSignin = tab === 'signin';
    document.getElementById('auth-tab-signin')?.classList.toggle('active', isSignin);
    document.getElementById('auth-tab-signup')?.classList.toggle('active', !isSignin);
    const formSignin = document.getElementById('form-signin');
    const formSignup = document.getElementById('form-signup');
    if (formSignin) formSignin.style.display = isSignin ? 'block' : 'none';
    if (formSignup) formSignup.style.display = !isSignin ? 'block' : 'none';
    openModal('modal-auth');
  };

  document.getElementById('auth-tab-signin')?.addEventListener('click', () => openAuthModal('signin'));
  document.getElementById('auth-tab-signup')?.addEventListener('click', () => openAuthModal('signup'));
  document.getElementById('join-cta-btn')?.addEventListener('click', () => openAuthModal('signup'));

  // Quick Demo Login Buttons
  document.getElementById('quick-login-student')?.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal('modal-auth');
    updateRoleState('member');
    showToast('Signed in as Student (Aarav Shah)', 'success');
  });

  document.getElementById('quick-login-admin')?.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal('modal-auth');
    updateRoleState('admin');
    showToast('Signed in as Club Administrator (Riya Kulkarni)', 'success');
  });

  document.getElementById('form-signin')?.addEventListener('submit', (e) => {
    e.preventDefault();
    closeModal('modal-auth');
    updateRoleState('member');
    showToast('Signed in successfully!', 'success');
  });

  document.getElementById('form-signup')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const dept = document.getElementById('signup-dept').value;
    const year = document.getElementById('signup-year').value;
    const hackerrank = document.getElementById('signup-hackerrank').value.trim() || name.toLowerCase().replace(/\s+/g, '_');

    // Create user in state
    state.users.member.name = name;
    state.users.member.email = email;
    state.users.member.department = dept;
    state.users.member.year = year;
    state.users.member.hackerrank = hackerrank;

    // Add to members directory
    state.members.push({
      id: Date.now(),
      name,
      year,
      department: dept,
      designation: 'Active Member',
      role: 'Member',
      skills: ['Learning', 'C++'],
      hackerrank,
      points: 50, // Welcome points
      solved: 0,
      bio: 'New member ready to build and compete.',
      achievements: ['Joined ENTC Coding Club'],
      email
    });

    closeModal('modal-auth');
    updateRoleState('member');
    showToast(`Welcome ${name}! Your account has been created. +50 Welcome XP awarded!`, 'success');
  });

  // Account Deletion Flow
  document.getElementById('trigger-delete-account-btn')?.addEventListener('click', () => {
    const confirmation = prompt('Are you sure you want to delete your account? Type "DELETE" to confirm permanent erasure and anonymization:');
    if (confirmation === 'DELETE') {
      state.auditLogs.unshift({
        timestamp: 'Just now',
        actor: state.users[state.currentRole]?.name || 'Student',
        action: 'DELETE_ACCOUNT',
        entity: 'User Profile',
        result: 'Data erased & contest history anonymized'
      });
      closeModal('modal-account-settings');
      updateRoleState('visitor');
      showToast('Your account has been deleted and contest history anonymized.', 'info');
    } else if (confirmation !== null) {
      alert('Deletion cancelled: Confirmation word did not match.');
    }
  });

  // =========================================================================
  // INITIALIZATION
  // =========================================================================
  // Header scroll transition: Logo & Buttons merge into center nav pill
  const updateHeaderState = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 30);
  };
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  renderHeaderUser();
  renderHomePreviews();
  renderEventsGrid();
  renderMembersGrid();
  renderLeaderboard();
  initHashRoute();

  console.log('ENTC Coding Club portal initialized successfully.');
})();
