<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/png" href="/wp-content/uploads/2026/04/favicon.png">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

  <!-- NAVIGATION -->
  <nav class="nav">
    <div class="nav-inner">
      <a href="<?php echo home_url(); ?>" class="nav-logo">
        <img src="<?php echo obsidiana_upload('logo.png'); ?>" alt="Obsidiana TokenBridge Logo">
      </a>
      <div class="nav-links">
        <a href="<?php echo home_url(); ?>"<?php if (is_front_page()) echo ' class="active"'; ?>>Home</a>
        <a href="<?php echo home_url('/services/'); ?>"<?php if (is_page('services')) echo ' class="active"'; ?>>Services</a>
        <a href="<?php echo home_url('/about/'); ?>"<?php if (is_page('about')) echo ' class="active"'; ?>>About</a>
        <a href="<?php echo home_url('/contact/'); ?>"<?php if (is_page('contact')) echo ' class="active"'; ?>>Contact</a>
        <a href="<?php echo home_url('/contact/'); ?>" class="btn-gold">Let's Talk</a>
      </div>
      <button class="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
  <div class="mobile-nav">
    <a href="<?php echo home_url(); ?>">Home</a>
    <a href="<?php echo home_url('/services/'); ?>">Services</a>
    <a href="<?php echo home_url('/about/'); ?>">About</a>
    <a href="<?php echo home_url('/contact/'); ?>">Contact</a>
    <a href="<?php echo home_url('/contact/'); ?>" class="btn-gold">Let's Talk</a>
  </div>
