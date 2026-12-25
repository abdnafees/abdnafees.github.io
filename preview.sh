#!/bin/sh
# Preview the site at http://localhost:4000 using the Ruby that ships with macOS.
# The first run installs Jekyll into vendor/ (ignored by git).
# Versions are pinned: Jekyll, theme and plugins match GitHub Pages, the rest fit Ruby 2.6.
set -e
cd "$(dirname "$0")"
export GEM_HOME="$PWD/vendor/gems" GEM_PATH="$PWD/vendor/gems" JEKYLL_NO_BUNDLER_REQUIRE=true LANG=en_US.UTF-8
if [ ! -f vendor/.ready ]; then
  gem install --no-document --conservative --ignore-dependencies \
    addressable:2.8.7 colorator:1.1.0 concurrent-ruby:1.3.8 em-websocket:0.5.3 eventmachine:1.2.7 \
    ffi:1.15.5 forwardable-extended:2.6.0 http_parser.rb:0.8.0 i18n:1.14.7 jekyll:3.10.0 jekyll-feed:0.17.0 \
    jekyll-sass-converter:1.5.2 jekyll-seo-tag:2.8.0 jekyll-watch:2.2.1 kramdown:2.6.1 \
    kramdown-parser-gfm:1.1.0 liquid:4.0.4 listen:3.10.1 mercenary:0.3.6 minima:2.5.1 pathutil:0.16.2 \
    public_suffix:5.1.1 rb-fsevent:0.11.2 rb-inotify:0.11.1 rexml:3.5.3 rouge:3.30.0 safe_yaml:1.0.5 \
    sass:3.7.4 sass-listen:4.0.0 webrick:1.8.2
  touch vendor/.ready
fi
exec vendor/gems/bin/jekyll serve --host 127.0.0.1 --port "${PORT:-4000}" "$@"
