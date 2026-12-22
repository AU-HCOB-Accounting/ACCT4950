(function () {
  // One entry for each chapter page that exists; `slides` are its public decks: label, file, topic.
  var chapters = [
    { file: 'ch01.html', num: '1', title: 'How VITA Works',
      slides: [
        ['Lecture 1', 'l01-how-vita-works.html', 'How VITA works']
      ] },
    { file: 'ch02.html', num: '2', title: 'Who Files, and How',
      slides: [
        ['Lecture 2', 'l02-who-files-and-how.html', 'Who files, and how']
      ] },
    { file: 'ch03.html', num: '3', title: 'Dependents and the Credits They Unlock',
      slides: [
        ['Lecture 3', 'l03-dependents-and-credits.html', 'Dependents and credits']
      ] },
    { file: 'ch04.html', num: '4', title: 'Reading Income Documents',
      slides: [
        ['Lecture 4', 'l04-income-documents.html', 'Income documents']
      ] },
    { file: 'ch05.html', num: '5', title: 'From Income to Taxable Income',
      slides: [
        ['Lecture 5', 'l05-income-to-taxable-income.html', 'Income to taxable income']
      ] },
    { file: 'ch06.html', num: '6', title: 'Credits, Payments, and the Refund',
      slides: [
        ['Lecture 6', 'l06-credits-and-refund.html', 'Credits and the refund']
      ] },
    { file: 'ch07.html', num: '7', title: 'The Whole Return in TaxSlayer',
      slides: [] },
    { file: 'ch08.html', num: '8', title: 'Working for Yourself',
      slides: [
        ['Extra 1', 'l07-working-for-yourself.html', 'Working for yourself']
      ] },
    { file: 'ch09.html', num: '9', title: 'Health Coverage and Family Costs',
      slides: [
        ['Extra 2', 'l08-health-coverage-and-family-costs.html', 'Health coverage, family costs']
      ] },
    { file: 'ch10.html', num: '10', title: 'Retirement, Investments, and Itemizing',
      slides: [
        ['Extra 3', 'l09-retirement-investments-itemizing.html', 'Retirement, investments, itemizing']
      ] }
  ];

  var currentFile = location.pathname.split('/').pop() || 'index.html';

  // A heading may carry a link to the slides. The link is not a part of the title: keep it out of the
  // sidebar labels and out of the generated anchor ids.
  function headingText(el) {
    var clone = el.cloneNode(true);
    clone.querySelectorAll('.vlinks, .vlink').forEach(function (n) { n.remove(); });
    return clone.textContent.trim();
  }

  function buildSidebar() {
    var sidebar = document.createElement('nav');
    sidebar.id = 'sidebar';
    sidebar.innerHTML = '<div id="sidebar-header">' +
      '<span class="sidebar-book-title">ACCT 4950</span>' +
      '<button id="sidebar-close" aria-label="Close navigation">&times;</button>' +
      '</div>' +
      '<ul id="sidebar-chapters"></ul>';

    var ul = sidebar.querySelector('#sidebar-chapters');

    // The way back to the course site (2027spring/index.html), above the chapters.
    var home = document.createElement('li');
    home.className = 'sidebar-chapter';
    home.innerHTML = '<a class="sidebar-chapter-link" href="../index.html"><span class="sidebar-ch-num">Home</span>' +
      '<span class="sidebar-ch-title">Course home: lectures, weeks, syllabus</span></a>';
    ul.appendChild(home);

    chapters.forEach(function (ch) {
      var isCurrent = currentFile === ch.file;
      var li = document.createElement('li');
      li.className = 'sidebar-chapter' + (isCurrent ? ' active' : '');

      var a = document.createElement('a');
      a.href = ch.file;
      a.className = 'sidebar-chapter-link';
      a.innerHTML = (ch.num ? '<span class="sidebar-ch-num">Ch ' + ch.num + '</span>' : '<span class="sidebar-ch-num">Intro</span>') +
        '<span class="sidebar-ch-title">' + ch.title + '</span>';

      if (isCurrent) a.setAttribute('aria-current', 'page');
      li.appendChild(a);

      if (isCurrent) {
        var sections = document.querySelectorAll('h2.section-title');
        if (sections.length > 0) {
          var subUl = document.createElement('ul');
          subUl.className = 'sidebar-sections';
          sections.forEach(function (h2) {
            var label = headingText(h2);
            if (!h2.id) {
              h2.id = 'sec-' + label.toLowerCase()
                .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').substring(0, 40);
            }
            var subLi = document.createElement('li');
            var subA = document.createElement('a');
            subA.href = '#' + h2.id;
            subA.className = 'sidebar-section-link';
            subA.textContent = label;
            subA.addEventListener('click', function (e) {
              e.preventDefault();
              h2.scrollIntoView({ behavior: 'smooth', block: 'start' });
              history.replaceState(null, '', '#' + h2.id);
              h2.tabIndex = -1;                           // the keyboard goes on from the heading, as after a plain link
              h2.focus({ preventScroll: true });
              if (window.innerWidth < 1100) setOpen(false);
            });
            subLi.appendChild(subA);
            subUl.appendChild(subLi);
          });
          li.appendChild(subUl);
        }
      }

      ul.appendChild(li);
    });

    // The slides of the open chapter, at the end of the list, in the folder that the headings' links name.
    var first = document.querySelector('a.slink');
    var folder = first ? first.getAttribute('href') : '../lectures/';
    folder = folder.slice(0, folder.lastIndexOf('/') + 1);
    chapters.forEach(function (ch) {
      if (currentFile !== ch.file) return;
      ch.slides.forEach(function (s) {
        var li = document.createElement('li');
        li.className = 'sidebar-chapter sidebar-tool';
        var a = document.createElement('a');
        a.href = folder + s[1];
        a.target = '_blank';
        a.rel = 'noopener';
        a.className = 'sidebar-chapter-link';
        a.innerHTML = '<span class="sidebar-ch-num">Slides</span><span class="sidebar-ch-title">' + s[0] + ': ' + s[2] + '</span>';
        li.appendChild(a);
        ul.appendChild(li);
      });
    });

    document.body.insertBefore(sidebar, document.body.firstChild);

    var toggle = document.createElement('button');
    toggle.id = 'sidebar-toggle';
    toggle.setAttribute('aria-label', 'Navigation');
    toggle.setAttribute('aria-controls', 'sidebar');
    toggle.innerHTML = '<span></span><span></span><span></span>';
    document.body.insertBefore(toggle, sidebar);          // just before the menu: Tab goes from the button into it

    // On a narrow screen the menu is shut until its button is pressed (shared.css: shut, its links are out of the Tab order).
    function setOpen(on) {
      sidebar.classList.toggle('open', on);
      toggle.setAttribute('aria-expanded', on ? 'true' : 'false');
    }
    setOpen(false);

    toggle.addEventListener('click', function () {
      setOpen(!sidebar.classList.contains('open'));
    });

    sidebar.querySelector('#sidebar-close').addEventListener('click', function () {
      setOpen(false);
      toggle.focus();
    });

    document.addEventListener('click', function (e) {
      if (window.innerWidth < 1100 && sidebar.classList.contains('open') &&
          !sidebar.contains(e.target) && !toggle.contains(e.target)) { // a tap can land on one of its three lines
        setOpen(false);
      }
    });

    highlightOnScroll(sidebar);
  }

  function highlightOnScroll(sidebar) {
    var sectionLinks = sidebar.querySelectorAll('.sidebar-section-link');
    if (sectionLinks.length === 0) return;

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          var scrollY = window.scrollY || window.pageYOffset;
          var current = null;
          var headings = document.querySelectorAll('h2.section-title');
          headings.forEach(function (h) {
            if (h.getBoundingClientRect().top <= 120) current = h.id;
          });
          sectionLinks.forEach(function (a) {
            var here = a.getAttribute('href') === '#' + current;
            a.classList.toggle('viewing', here);
            if (here) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
          });
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildSidebar);
  } else {
    buildSidebar();
  }
})();
