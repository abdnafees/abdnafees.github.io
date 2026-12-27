# abdnafees.github.io

My blog, plus the [Learning page](https://abdnafees.github.io/learning/): what I'm building, how it's going, and a dated log.

## Add a log entry

Open `_data/learning/log.yml`, copy a block, change it:

```yaml
- date: 2027-01-15
  title: What I learned, in a few words
  text: One to three plain sentences.
  link: https://youtu.be/...      # optional
  link_text: Watch the video      # needed if there is a link
```

Order doesn't matter. The page sorts by date. If your text contains a colon followed by a space, put the whole text in double quotes.

## Add or update a project

Open `_data/learning/projects.yml`. To change a project's light, edit its `status`: `working`, `testing`, `experiment` or `parked`.

For a new project, copy a block, give it a new `id`, and pick a drawing for `object`: `board`, `dial`, `kite`, `laptop`, `gamepad`, `tag`, `paper` or `box`. Drawings live in `_includes/bench/`.

## Write a blog post

Add `_posts/YYYY-MM-DD-some-title.md`. Copy the top of an existing post. Add a one-line `description`: the Blog page shows it under the title. The home page lists the newest three posts.

## Change the videos or photos on the home page

Videos are in `_data/videos.yml`, with thumbnails in `assets/images/videos/`. Photos are in `_data/photos.yml`, with files in `assets/images/bench/`. Remove location data from a photo before you add it.

## Change the About page or footer links

About is `about.md`. Its picture is `assets/images/me/portrait.jpg`: replace that file with a square photo to change it. The picture shown when a link is shared is set by `image` at the top of each page or post, and the files are in `assets/images/share/` (1200 × 630). A page without one uses `assets/images/share-card.jpg`. Footer links are in `_data/social.yml`.

The look of the whole site is one file, `assets/site.css`.

## Preview

```sh
./preview.sh
```

Then open http://localhost:4000/learning/. The first run takes a few minutes while it installs Jekyll into `vendor/`.

## Publish

GitHub Pages rebuilds the site whenever `main` is pushed:

```sh
git add -A
git commit -m "Add log entry"
git push
```

It's usually live within a couple of minutes.

## Before you push

This repo is public, including its history. Keep out private details, unreleased game builds and other people's names.
