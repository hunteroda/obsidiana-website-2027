<?php
/**
 * Template Name: About
 */
get_header(); ?>

  <!-- ABOUT HERO -->
  <section class="about-hero">
    <div class="container reveal">
      <h1>A Message from the <span class="gold">Founder</span></h1>
    </div>
  </section>

  <!-- FOUNDER BIO -->
  <section class="section-sm">
    <div class="container">
      <div class="founder-layout reveal">
        <div class="founder-photo">
          <img src="/wp-content/uploads/obsidiana/ryo-profile2.jpg" alt="Ryo Fang" style="width:100%; height:100%; object-fit:cover; border-radius:6px;">
        </div>
        <div class="founder-bio">
          <p> "I&rsquo;ve spent over 20 years as a global business builder, crossing continents and industries with one constant: turning real assets into real value. Born and raised in East Asia until my teenage years, I received my higher education in Europe. This background shaped me into a true global citizen. I am fully fluent in English, Mandarin, and Spanish, which has always helped me navigate complex cross-border deals with ease.</p>

          <p style="text-indent: 2em;">My career began in the early 2000s during the global trade boom. As a close aide to the owner of a leading European engineering and manufacturing firm, I assisted in relocating production lines to Asia and expanding overseas markets. Those five-plus years gave me a rare insider education from top-notch European entrepreneurs and built a solid foundation in engineering knowledge, business skills, and global perspective.</p>

          <p style="text-indent: 2em;">For the next decade, I was recruited to launch the LATAM mining division for a publicly listed industrial multinational. As a core member of the management, I played a pivotal role in building the operation from scratch into a $50 million annual revenue business unit. Although I am not a pure technician by training, ten years on the ground made me conversant in every aspect of the mining value chain &mdash; geology, mining, beneficiation, metallurgy, and trade. My network runs from grassroots miners to mega-project executives, top industry lawyers, and regulators across Andes and LATAM.</p>

          <p style="text-indent: 2em;">For the past five-plus years, I have participated in multiple high-value real estate transactions in Hong Kong, Dubai, the United States, and Mexico. These deals gave me first-hand insight into those markets and sophisticated methods of assessment and structuring.</p>

          <p style="text-indent: 2em;">Today, I see the explosive opportunity in Real-World Asset tokenization. The crypto world needs credible, verifiable backing &mdash; not speculation alone. That is exactly where my unique experience and background bring real value: deep, on-the-ground sourcing of proven mining reserves in the Andes and LATAM, combined with premium real-estate portfolios across key global hubs."</p>

          <p class="signature">Ryo Fang</p>
          <p class="signature-title">Founder</p>
        </div>
      </div>
    </div>
  </section>

  <!-- PHOTO CAROUSEL -->
  <section class="section-sm">
    <div class="container">
      <div class="photo-carousel">
        <div class="photo-track photo-track-long">
          <img src="<?php echo obsidiana_upload('about-01.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-02.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-03.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-04.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-05.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-06.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-07.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-08.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-09.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-10.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-11.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-12.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-13.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-14.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-01.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-02.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-03.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-04.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-05.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-06.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-07.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-08.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-09.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-10.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-11.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-12.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-13.jpg'); ?>" alt="Ryo Fang">
          <img src="<?php echo obsidiana_upload('about-14.jpg'); ?>" alt="Ryo Fang">
        </div>
      </div>
    </div>
  </section>

  <!-- QUOTE -->
  <section class="section-sm">
    <div class="container">
      <div class="quote-box reveal">
        <blockquote>&ldquo;We don&rsquo;t sell hype. We source the rocks and the rooftops that give your token real collateral, real yield, and real longevity.&rdquo;</blockquote>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-section">
    <div class="container reveal">
      <h2>Ready to back your project with verifiable <span class="gold">mining reserves</span> and <span class="gold">global real estate?</span></h2>
      <a href="<?php echo home_url('/contact/'); ?>" class="btn-gold">Let's Talk &rarr;</a>
    </div>
  </section>

<?php get_footer(); ?>
