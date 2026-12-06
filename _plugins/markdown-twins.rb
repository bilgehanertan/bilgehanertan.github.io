# frozen_string_literal: true

module Jekyll
  # Writes a raw-markdown twin of each page or document whose data names a `markdown_twin`
  # layout, at the URL llmstxt.org proposes: a directory URL gains `index.md`, a file URL
  # swaps its extension for `.md`. The source page learns its twin as `markdown_url`.
  class MarkdownTwinsGenerator < Generator
    safe true
    priority :low

    def generate(site)
      sources = site.pages + site.collections.values.flat_map(&:docs)
      twins = sources.filter_map do |source|
        layout = source.data['markdown_twin'] or next
        url = source.url.end_with?('/') ? "#{source.url}index.md" : source.url.sub(/\.[^.\/]*\z/, '.md')
        source.data['markdown_url'] = url

        # A .txt name keeps kramdown off; the permalink's .md extension names the output file.
        twin = PageWithoutAFile.new(site, site.source, File.dirname(url), 'index.txt')
        twin.data.merge!(
          'layout' => layout,
          'permalink' => url,
          'html_url' => source.url,
          'source' => source.data,
          'body' => source.content
        )
        twin
      end
      site.pages.concat(twins)
    end
  end
end
