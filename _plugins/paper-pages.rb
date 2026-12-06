# frozen_string_literal: true

module Jekyll
  # One page per bib entry at the scholar details_permalink, rendered by _layouts/paper.liquid.
  # jekyll-scholar's own details generator is not used: it renders each page while generating and
  # Jekyll renders it again, which parses the BibTeX braces ({{PACZero}: ...}) as Liquid.
  class PaperPagesGenerator < Generator
    include Jekyll::Scholar::Utilities

    safe true
    priority :high

    attr_reader :config

    def generate(site)
      @site = site
      @config = Scholar.defaults.merge(site.config['scholar'] || {})

      entries.each do |entry|
        url = details_path_for(entry)
        page = PageWithoutAFile.new(site, site.source, url, 'index.html')
        fields = liquidify(entry)
        page.data.merge!(
          'layout' => 'paper',
          'title' => fields['title'],
          'entry' => fields,
          'markdown_twin' => 'markdown/paper'
        )
        site.pages << page
      end
    end
  end
end
