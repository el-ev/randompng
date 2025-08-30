use png::Encoder;
use rand::Rng;
use std::io::BufWriter;
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn get_png(height: usize, width: usize) -> Box<[u8]> {
    let mut buf = Vec::new();
    let w = BufWriter::new(&mut buf);
    let mut encoder = Encoder::new(w, width as u32, height as u32);
    encoder.set_color(png::ColorType::Rgb);
    encoder.set_depth(png::BitDepth::Eight);
    let mut writer = encoder.write_header().unwrap();
    let mut rng = rand::rng();
    let mut data = vec![0; height * width * 3];
    rng.fill(&mut data[..]);
    writer.write_image_data(&data).unwrap();
    drop(writer);
    buf.into_boxed_slice()
}
