import React from 'react';
import { Layout } from '../components/Layout';
import { useNavigate } from "react-router-dom";
import { PATHS } from '../features/navigation/paths';
import { ChevronLeft } from 'lucide-react';

const SimplePage = ({ address, onlySlots }) => {
    const navigate = useNavigate();

    return (
        <Layout address={address} onlySlots={onlySlots}>
            <main>
                <section className="mx-auto px-4 sm:px-6 lg:px-8 mt-6 mb-12">
                    <div className="flex items-center gap-3 mb-6">
                        <button 
                            onClick={() => navigate(-1)} 
                            className="bg-[#7bff00] p-1.5 rounded-full text-black group-hover:scale-110 transition-transform">
                            <ChevronLeft size={18} strokeWidth={3} />
                        </button>
                        <h1 className="text-[24px] sm:text-[30px] font-bold text-white">
                            Simple Page
                        </h1>
                    </div>

                    <div className="bg-[#1B1C25] rounded-2xl p-6 sm:p-8 lg:p-10 border border-white/5">
                        <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
                            <div className="space-y-4">
                                <p className="text-sm sm:text-base leading-relaxed">
                                    Relationships related to the calculation of bets on failed or interrupted events shall be regulated by the norms defined by this subpont.
                                </p>
                                <p className="text-sm sm:text-base leading-relaxed">
                                    In case of receiving reliable information on the postponement of any event or in case of mistakes in the offered events before the start of the game (wrong participant name in the betting pair, or in case of incorrectly named homes, as well as in case of force majeure, including technical failures that may prevent Partial betting), the Organizer has the right (but is not obliged to) cancel the draw, return all the bet amounts and announce a new draw based on the mentioned.
                                </p>
                                <p className="text-sm sm:text-base leading-relaxed">
                                    If one of the events included in the version does not take place or is interrupted, the Organizer redistributes the winning fund without taking into account the failed or interrupted event.
                                </p>
                                <p className="text-sm sm:text-base leading-relaxed">
                                    For example, 6 events were announced in the version by the Organizer and one did not take place or was interrupted, in this case in the version predicted by the Participant only correctly predicted outcomes will be taken into account, without taking into account the failed or interrupted match.
                                </p>
                                <p className="text-sm sm:text-base leading-relaxed">
                                    The bet is considered accepted after being placed (registered) on the Organizer's server. Internet channel failures are not grounds for cancelling bets placed on the server.
                                </p>
                                <p className="text-sm sm:text-base leading-relaxed">
                                    The game results are displayed in real time (live) on the organizer's website and remain 48 hours after the end of the active tournament.
                                </p>
                                <p className="text-sm sm:text-base leading-relaxed">
                                    The results of the game are summarized and published on the Organizer's website, only the data of official sources will be considered valid. The official source is <a href="https://www.colossusbets.com/pools/sports/football" target="_blank" rel="noopener noreferrer" className="text-[#7bff00] hover:underline">https://www.colossusbets.com/pools/sports/football</a>.
                                </p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/10">
                                <h2 className="text-lg sm:text-xl font-bold text-white mb-4">
                                    2.3.21. Multi "BetBuilder" bet (Same Game Multi) (SGM)
                                </h2>
                                <div className="space-y-4">
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        BetBuilder is a function of "Sports" section of the "Create Your Bet" Organizer, which allows the Participant to create a bet (Multi "BetBuilder" bet), where several outcomes of the same sporting events can be included.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        Multi "BetBuilder" bet (from now on referred to as the "BetBuilder" bet) wins, if the outcomes of all the events included in it win.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        The function is available for more than 10 sports, including Football, Basketball, Ice hockey, American football, Baseball, Rugby league, Cricket, Australian football, National Collegiate Athletic Association Football (NCAAF) and Mixed martial arts /the list is being updated/.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        BetBuilder is not available for all sporting events. If available, the Participant will have the opportunity to see the BB symbol next to the event on the Organizer's website.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        The BetBuilder bet is calculated as follows:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4 text-sm sm:text-base">
                                        <li className="leading-relaxed">
                                            individual odds generated for different selected outcomes of the same event are generalized (added up), according to the calculation results, to form one total winning odd, and if "BetBuilder" bet wins, they are paid according to the given total odd, that is, the bet amount is multiplied by the total winning odd.
                                        </li>
                                        <li className="leading-relaxed">
                                            The participant places one bet for all outcomes of the event.
                                        </li>
                                        <li className="leading-relaxed">
                                            For the purposes of this function, in these rules, the term "Bet" refers to the BetBuilder bet.
                                        </li>
                                    </ul>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        If the bet (bets) is considered to be void, it is returned to the participants at an odd of 1.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        Relationships related to the calculation of bets on failed or interrupted events shall be regulated by the norms defined by this subpont.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        In case of receiving reliable information on the postponement of any event or in case of mistakes in the offered events before the start of the game (wrong participant name in the betting pair, or in case of incorrectly named homes, as well as in case of force majeure, including technical failures that may prevent Partial betting), the Organizer has the right (but is not obliged to) cancel the draw, return all the bet amounts and announce a new draw based on the mentioned.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        If one of the events included in the version does not take place or is interrupted, the Organizer redistributes the winning fund without taking into account the failed or interrupted event.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        For example, 6 events were announced in the version by the Organizer and one did not take place or was interrupted, in this case in the version predicted by the Participant only correctly predicted outcomes will be taken into account, without taking into account the failed or interrupted match.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        The bet is considered accepted after being placed (registered) on the Organizer's server. Internet channel failures are not grounds for cancelling bets placed on the server.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        The game results are displayed in real time (live) on the organizer's website and remain 48 hours after the end of the active tournament.
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        The results of the game are summarized and published on the Organizer's website, only the data of official sources will be considered valid. The official source is <a href="https://www.colossusbets.com/pools/sports/football" target="_blank" rel="noopener noreferrer" className="text-[#7bff00] hover:underline">https://www.colossusbets.com/pools/sports/football</a>.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
};

export default SimplePage;
