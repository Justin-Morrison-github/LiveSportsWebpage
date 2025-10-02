export const trackImages: Record<string, string> = {
    "albert_park": "https://cdn.racingnews365.com/Circuits/Australia/_503xAUTO_crop_center-center_none/f1_2024_aus_outline.png",
    "shanghai": "https://cdn.racingnews365.com/Circuits/China/_503xAUTO_crop_center-center_none/f1_2024_chn_outline.png",
    "suzuka": "https://cdn.racingnews365.com/Circuits/Japan/_503xAUTO_crop_center-center_none/f1_2024_jap_outline.png",
    "bahrain": "https://cdn.racingnews365.com/Circuits/Bahrain/_503xAUTO_crop_center-center_none/f1_2024_bhr_outline.png",
    "jeddah": "https://cdn.racingnews365.com/Circuits/Saudi-Arabia/_503xAUTO_crop_center-center_none/f1_2024_sau_outline.png",
    "miami": "https://cdn.racingnews365.com/Circuits/Miami/_503xAUTO_crop_center-center_none/f1_2024_mia_outline.png",
    "imola": "https://cdn.racingnews365.com/Circuits/Imola/_503xAUTO_crop_center-center_none/f1_2024_ero_outline.png",
    "monaco": "https://cdn.racingnews365.com/Circuits/Monaco/_503xAUTO_crop_center-center_none/f1_2024_mco_outline.png",
    "catalunya": "https://cdn.racingnews365.com/Circuits/Spain/_503xAUTO_crop_center-center_none/f1_2024_spn_outline.png",
    "villeneuve": "https://cdn.racingnews365.com/Circuits/Canada/_503xAUTO_crop_center-center_none/f1_2024_can_outline.png",
    "red_bull_ring": "https://cdn.racingnews365.com/Circuits/Austria/_503xAUTO_crop_center-center_none/f1_2024_aut_outline.png",
    "silverstone": "https://cdn.racingnews365.com/Circuits/Great-Britain/_503xAUTO_crop_center-center_none/f1_2024_gbr_outline.png",
    "spa": "https://cdn.racingnews365.com/Circuits/Belgium/_503xAUTO_crop_center-center_none/f1_2024_bel_outline.png",
    "hungaroring": "https://cdn.racingnews365.com/Circuits/Hungary/_503xAUTO_crop_center-center_none/f1_2024_hun_outline.png",
    "zandvoort": "https://cdn.racingnews365.com/Circuits/The-Netherlands/_503xAUTO_crop_center-center_none/f1_2024_nld_outline.png",
    "monza": "https://cdn.racingnews365.com/Circuits/Italy/_503xAUTO_crop_center-center_none/f1_2024_ita_outline.png",
    "baku": "https://cdn.racingnews365.com/Circuits/Azerbaijan/_503xAUTO_crop_center-center_none/f1_2024_aze_outline.png",
    "marina_bay": "https://cdn.racingnews365.com/Circuits/Singapore/_503xAUTO_crop_center-center_none/f1_2024_sgp_outline.png",
    "americas": "https://cdn.racingnews365.com/Circuits/United-States/_503xAUTO_crop_center-center_none/f1_2024_usa_outline.png",
    "rodriguez": "https://cdn.racingnews365.com/Circuits/Mexico/_503xAUTO_crop_center-center_none/f1_2024_mex_outline.png",
    "interlagos": "https://cdn.racingnews365.com/Circuits/Brazil/_503xAUTO_crop_center-center_none/f1_2024_bra_outline.png",
    "vegas": "https://cdn.racingnews365.com/Circuits/Las-Vegas/_503xAUTO_crop_center-center_none/f1_2024_lve_outline.png",
    "losail": "https://cdn.racingnews365.com/Circuits/Qatar/_503xAUTO_crop_center-center_none/f1_2024_qat_outline.png",
    "yas_marina": "https://cdn.racingnews365.com/Circuits/Abu-Dhabi/_503xAUTO_crop_center-center_none/f1_2024_abu_outline.png"
}

export const TrackImage = ({ track }: { track: string }) => {
    if (!track) return null;
    const src = trackImages[track];
    if (!src) return null;
    return <div className="border w-fit h-fit p-2 rounded-lg">
        <img src={src} alt={track} className="select-none" width={200} />
    </div>;
};