(function (Drupal, once) {
  'use strict';

  Drupal.behaviors.searchViewToolbar = {
    attach: function (context) {
      once('search-view-toolbar', '.view-id-search .search-view__toolbar', context).forEach(function (toolbar) {
        const view = toolbar.closest('.view-id-search');
        const summary = view.querySelector('.search-view__summary');
        if (summary) {
          toolbar.prepend(summary);
        }
      });
    }
  };
})(Drupal, once);
