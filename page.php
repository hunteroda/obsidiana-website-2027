<?php
/**
 * Default Page Template
 */
get_header(); ?>

  <section class="page-header">
    <div class="container reveal">
      <h1><?php the_title(); ?></h1>
    </div>
  </section>

  <section class="section-sm">
    <div class="container reveal" style="max-width:860px; margin:0 auto;">
      <?php
      while ( have_posts() ) :
        the_post();
        the_content();
      endwhile;
      ?>
    </div>
  </section>

<?php get_footer(); ?>
