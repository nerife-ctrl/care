<?php
/**
 * CAREI CONTAINERS - Exportateur complet WordPress Listings (Vehica / CPT)
 * Déposez ce fichier à la racine de votre WordPress (public_html/export-carei-listings.php)
 * Inspecter la structure : https://careicontainers.com/export-carei-listings.php?token=carei2026&inspect=1
 * Exporter le JSON : https://careicontainers.com/export-carei-listings.php?token=carei2026
 */

if (!isset($_GET['token']) || $_GET['token'] !== 'carei2026') {
    http_response_code(403);
    die('Accès refusé. Token invalide.');
}

if (file_exists(__DIR__ . '/wp-load.php')) {
    require_once __DIR__ . '/wp-load.php';
} else {
    http_response_code(500);
    die('Erreur : wp-load.php introuvable. Placez ce fichier à la racine de WordPress.');
}

@ini_set('memory_limit', '512M');
@set_time_limit(300);

$ignored_types = [
    'attachment', 'revision', 'nav_menu_item', 'custom_css', 'customize_changeset',
    'oembed_cache', 'user_request', 'wp_block', 'wp_template', 'wp_template_part',
    'wp_navigation', 'wp_global_styles', 'elementor_library', 'e-landing-page',
    'wpcf7_contact_form', 'mc4wp-form', 'acf-field', 'acf-field-group',
    'vehica_template', 'vehica_field', 'vehica_config', 'vehica_custom_field',
    'shop_order', 'shop_coupon'
];

// Mode inspection rapide
if (isset($_GET['inspect']) && $_GET['inspect'] === '1') {
    header('Content-Type: application/json; charset=utf-8');
    $types = get_post_types(['public' => true], 'objects');
    $report = [];
    foreach ($types as $slug => $obj) {
        if (in_array($slug, $ignored_types, true)) continue;
        $counts = wp_count_posts($slug);
        $sample = get_posts(['post_type' => $slug, 'post_status' => 'publish', 'numberposts' => 1]);
        $sample_meta = !empty($sample) ? array_keys(get_post_meta($sample[0]->ID)) : [];
        $report[$slug] = [
            'label' => $obj->label,
            'publish_count' => isset($counts->publish) ? (int)$counts->publish : 0,
            'taxonomies' => get_object_taxonomies($slug),
            'sample_meta_keys' => $sample_meta,
        ];
    }
    echo json_encode(['site_url' => get_site_url(), 'post_types' => $report], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    exit;
}

header('Content-Type: application/json; charset=utf-8');
header('Content-Disposition: attachment; filename="carei-listings-export-' . date('Y-m-d') . '.json"');

$data = [
    'exported_at' => date('c'),
    'site_url' => get_site_url(),
    'products' => [],
    'reviews' => [],
    'orders' => [],
    'pages' => [],
    'articles' => [],
    'shipping' => []
];

$all_public_types = get_post_types(['public' => true], 'names');
$listing_types = array_values(array_diff($all_public_types, array_merge($ignored_types, ['post', 'page'])));
if (empty($listing_types)) {
    $listing_types = ['vehica_car', 'listing', 'hp_listing', 'product'];
}

$listing_posts = get_posts([
    'post_type' => $listing_types,
    'post_status' => ['publish'],
    'numberposts' => -1,
]);

foreach ($listing_posts as $post) {
    $all_meta = get_post_meta($post->ID);
    $image_urls = [];

    $thumb_id = get_post_thumbnail_id($post->ID);
    if ($thumb_id) {
        $src = wp_get_attachment_image_url($thumb_id, 'full');
        if ($src) $image_urls[] = $src;
    }

    $price = 0.0;
    foreach ($all_meta as $mkey => $mvals) {
        $val = isset($mvals[0]) ? $mvals[0] : '';
        $lkey = strtolower($mkey);

        if ($price <= 0 && (strpos($lkey, 'price') !== false || strpos($lkey, 'prix') !== false || strpos($lkey, 'tarif') !== false)) {
            $num = (float)preg_replace('/[^\d.]/', '', str_replace(',', '.', (string)$val));
            if ($num > 0) $price = $num;
        }

        if (strpos($lkey, 'gallery') !== false || strpos($lkey, 'image') !== false || strpos($lkey, 'photo') !== false || strpos($lkey, 'vehica_') === 0) {
            $unserialized = maybe_unserialize($val);
            $candidates = is_array($unserialized) ? $unserialized : preg_split('/[\s,]+/', (string)$val);
            foreach ((array)$candidates as $cand) {
                if (is_numeric($cand) && (int)$cand > 0) {
                    $u = wp_get_attachment_image_url((int)$cand, 'full');
                    if ($u && !in_array($u, $image_urls, true)) $image_urls[] = $u;
                } elseif (is_string($cand) && preg_match('#^https?://#i', $cand)) {
                    if (!in_array($cand, $image_urls, true)) $image_urls[] = $cand;
                }
            }
        }
    }

    $categories = [];
    $taxonomies = get_object_taxonomies($post->post_type);
    $brand_name = 'CAREI CONTAINERS';
    $condition = 'Neuf';

    foreach ($taxonomies as $tax) {
        $terms = get_the_terms($post->ID, $tax);
        if (!$terms || is_wp_error($terms)) continue;
        foreach ($terms as $t) {
            $ltax = strtolower($tax);
            $lname = strtolower($t->name);
            if (strpos($ltax, 'brand') !== false || strpos($ltax, 'make') !== false || strpos($ltax, 'marque') !== false) {
                $brand_name = html_entity_decode($t->name, ENT_QUOTES, 'UTF-8');
            } elseif (strpos($ltax, 'condition') !== false || strpos($lname, 'occasion') !== false || strpos($lname, 'comme neuf') !== false) {
                if (strpos($lname, 'occasion') !== false) $condition = 'Occasion';
                elseif (strpos($lname, 'comme neuf') !== false || strpos($lname, 'one trip') !== false) $condition = '1er Voyage';
            } elseif (strpos($ltax, 'tag') === false) {
                $categories[] = [
                    'id' => $t->term_id,
                    'name' => html_entity_decode($t->name, ENT_QUOTES, 'UTF-8'),
                    'slug' => $t->slug,
                    'parent' => $t->parent
                ];
            }
        }
    }

    $clean_title = preg_replace('/\s+/', ' ', html_entity_decode($post->post_title, ENT_QUOTES, 'UTF-8'));
    if (substr_count($clean_title, '-') >= 3 && substr_count($clean_title, ' ') <= 1) {
        $clean_title = trim(preg_replace('/-+/', ' ', $clean_title));
    }

    $meta_title = get_post_meta($post->ID, 'rank_math_title', true) ?: get_post_meta($post->ID, '_yoast_wpseo_title', true) ?: ($clean_title . ' | CAREI CONTAINERS');
    $meta_desc = get_post_meta($post->ID, 'rank_math_description', true) ?: get_post_meta($post->ID, '_yoast_wpseo_metadesc', true);
    $gtin = get_post_meta($post->ID, '_gtin', true) ?: get_post_meta($post->ID, 'gtin', true) ?: null;

    $data['products'][] = [
        'id' => $post->ID,
        'name' => $clean_title,
        'slug' => $post->post_name,
        'type' => 'simple',
        'description' => apply_filters('the_content', $post->post_content),
        'short_description' => $post->post_excerpt ?: wp_trim_words(wp_strip_all_tags($post->post_content), 28),
        'price' => $price,
        'regular_price' => $price,
        'sale_price' => 0,
        'stock' => 5,
        'images' => $image_urls,
        'categories' => $categories,
        'meta_title' => $meta_title,
        'meta_description' => $meta_desc,
        'gtin' => $gtin,
        'brand' => $brand_name,
        'attributes' => [
            'État' => $condition,
            'Marque' => $brand_name,
        ],
    ];
}

// Pages
foreach (get_posts(['post_type' => 'page', 'post_status' => 'publish', 'numberposts' => -1]) as $p) {
    $data['pages'][] = [
        'title' => html_entity_decode($p->post_title, ENT_QUOTES, 'UTF-8'),
        'slug' => $p->post_name,
        'content' => apply_filters('the_content', $p->post_content),
        'excerpt' => $p->post_excerpt,
    ];
}

// Articles de blog
foreach (get_posts(['post_type' => 'post', 'post_status' => 'publish', 'numberposts' => -1]) as $a) {
    $thumb_id = get_post_thumbnail_id($a->ID);
    $img = $thumb_id ? wp_get_attachment_image_url($thumb_id, 'full') : null;
    $data['articles'][] = [
        'title' => html_entity_decode($a->post_title, ENT_QUOTES, 'UTF-8'),
        'slug' => $a->post_name,
        'content' => apply_filters('the_content', $a->post_content),
        'excerpt' => $a->post_excerpt,
        'image' => $img,
    ];
}

echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
exit;
