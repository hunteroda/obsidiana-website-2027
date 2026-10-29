<?php
/**
 * Main Index Template
 *
 * This is the most generic template file in a WordPress theme.
 * It is used to display a page when nothing more specific matches a query.
 */
get_header(); ?>

  <section class="page-header">
    <div class="container reveal">
      <h1><?php is_home() ? esc_html_e('Latest Posts', 'obsidiana') : the_title(); ?></h1>
    </div>
  </section>

  <section class="section-sm">
    <div class="container" style="max-width:860px; margin:0 auto;">
      <?php
      if ( have_posts() ) :
        while ( have_posts() ) :
          the_post();
          ?>
          <article class="reveal" style="margin-bottom:48px;">
            <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
            <div><?php the_excerpt(); ?></div>
          </article>
          <?php
        endwhile;
      else :
        ?>
        <p><?php esc_html_e('No content found.', 'obsidiana'); ?></p>
        <?php
      endif;
      ?>
    </div>
  </section>

<?php get_footer(); ?>
