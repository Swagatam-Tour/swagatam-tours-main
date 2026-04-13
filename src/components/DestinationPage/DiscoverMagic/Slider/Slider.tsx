import SingleBlockSlider from '../../../shared/common/SingleBlockSlider/SingleBlockSlider';
import { SwiperSlide } from 'swiper/react';
import ImagesBigCard from '../../../shared/common/SliderCards/ImagesBigCard/ImagesBigCard';
import { Image } from '../../../../sanity/types/common';

interface Props {
  className?: string;
  images: Image[];
}

const Slider: React.FC<Props> = ({ className, images }) => {
  // Function to split the images into chunks of 5
  const chunkedImages = [];
  for (let i = 0; i < images?.length; i += 4) {
    chunkedImages.push(images.slice(i, i + 4));
  }

  return (
    <div className={className}>
      <SingleBlockSlider>
        {chunkedImages?.map((imageGroup, index) => (
          <SwiperSlide key={index}>
            <ImagesBigCard images={imageGroup} />
          </SwiperSlide>
        ))}
      </SingleBlockSlider>
    </div>
  );
};

export default Slider;
